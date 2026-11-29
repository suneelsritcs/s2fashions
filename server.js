import express from 'express';
import multer from 'multer';
import * as XLSX from 'xlsx';
import translate from 'google-translate-api-x';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// Serve static HTML from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Helper: Check if a string contains Chinese characters
const hasChinese = (text) => typeof text === 'string' && /[\u4e00-\u9fa5]/.test(text);

app.post('/upload', upload.single('excelFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload an Excel file.' });
    }

    // 1. Parse Excel buffer
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];

    // Convert sheet to 2D array (rows and columns)
    const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

    if (!rows.length) {
      return res.status(400).json({ error: 'The uploaded Excel sheet is empty.' });
    }

    // 2. Collect unique Chinese strings to avoid duplicate translations
    const uniqueChineseTexts = new Set();
    rows.forEach((row) => {
      row.forEach((cell) => {
        if (hasChinese(cell)) {
          uniqueChineseTexts.add(cell.trim());
        }
      });
    });

    // 3. Translate unique strings in batches
    const translationMap = new Map();
    const textsToTranslate = Array.from(uniqueChineseTexts);
    const BATCH_SIZE = 30;

    for (let i = 0; i < textsToTranslate.length; i += BATCH_SIZE) {
      const batch = textsToTranslate.slice(i, i + BATCH_SIZE);
      const results = await translate(batch, { from: 'zh-CN', to: 'en' });
      const resArray = Array.isArray(results) ? results : [results];

      resArray.forEach((item, index) => {
        translationMap.set(batch[index], item.text);
      });
    }

    // 4. Replace Chinese cells with English translations
    const translatedRows = rows.map((row) =>
      row.map((cell) => {
        if (hasChinese(cell)) {
          return translationMap.get(cell.trim()) || cell;
        }
        return cell;
      })
    );

    res.json({
      sheetName: firstSheetName,
      rows: translatedRows,
    });
  } catch (error) {
    console.error('Processing error:', error);
    res.status(500).json({ error: 'Failed to process or translate the Excel file.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
