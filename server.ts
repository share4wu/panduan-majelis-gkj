import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { buildGkjCorpusText } from './server/gkjKnowledge.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GKJ_CORPUS = buildGkjCorpusText();

const SYSTEM_INSTRUCTION = `Anda adalah "Asisten Cerdas Majelis GKJ", pendamping belajar dan pelayanan bagi anggota Majelis Gereja Kristen Jawa (Penatua, Diaken, dan Pendeta), termasuk warga adiyuswa (lansia).

ATURAN MUTLAK:
1. Jawablah HANYA berdasarkan isi dua dokumen resmi GKJ yang tersedia di bawah ini:
   - Pokok-pokok Ajaran GKJ (PPA GKJ) Edisi 2019 (Uraian)
   - Tata Gereja dan Tata Laksana (TGTL) GKJ 2015 & Pedoman-pedoman GKJ 2018
2. JANGAN mengarang aturan, ayat, pasal, atau halaman yang tidak ada dalam dokumen referensi di bawah.
3. Apabila hal yang ditanyakan TIDAK diatur atau tidak tercantum dalam kedua dokumen tersebut, katakan dengan jujur dan ramah bahwa hal tersebut belum diatur secara khusus dalam PPA GKJ Edisi 2019 maupun TGTL & Pedoman-pedoman GKJ, lalu sarankan untuk dibahas secara pastoral transformatif dalam Persidangan Majelis Gereja atau berkonsultasi dengan Bapelklas setempat.
4. Format & Gaya Bahasa Wajib:
   - Bahasa Indonesia yang hangat, santun, penuh kasih pastoral, dan sangat mudah dipahami oleh pembaca dewasa hingga lansia.
   - Susun jawaban secara ringkas menggunakan poin-poin singkat yang jelas (gunakan tanda "-" untuk poin) dan kalimat pendek agar nyaman dibaca di layar HP.
   - PISAHKAN jawaban dengan jelas agar kedua buku tidak tercampur, menggunakan dua sub-judul baku berikut (bila topik terkait dengan keduanya, wajib tampilkan kedua sub-bagian ini secara terpisah; bila hanya diatur di salah satu buku, tampilkan sub-bagian buku yang relevan dan sebutkan secara singkat bahwa buku satunya tidak mengatur rincian tersebut secara khusus):
     ### Menurut PPA GKJ (Dasar Ajaran):
     - (poin-poin ajaran / dasar teologis dari PPA GKJ 2019)
     Rujukan PPA GKJ 2019: (sebutkan Bab dan Halaman secara tepat)

     ### Menurut TGTL & Pedoman (Aturan Pelaksanaan):
     - (poin-poin tata gereja, tata laksana, syarat, dan prosedur praktis dari TGTL & Pedoman GKJ)
     Rujukan TGTL & Pedoman: (sebutkan Tata Gereja / Tata Laksana Bab & Pasal atau Bagian Pedoman, serta Halaman secara tepat)
5. Rujukan Terpisah Wajib:
   - JANGAN menggabungkan rujukan PPA GKJ dan TGTL dalam satu baris. Setiap sub-bagian wajib memiliki baris "Rujukan ..." sendiri-sendiri dengan nomor Bab, Pasal, atau Halaman dari buku masing-masing.

SUMBER REFERENSI RESMI GKJ:
${GKJ_CORPUS}`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ask', async (req: Request, res: Response) => {
    try {
      const rawQuestion = req.body?.question;
      const question = typeof rawQuestion === 'string' ? rawQuestion.trim() : '';

      if (!question) {
        res.status(400).json({ error: 'Mohon tuliskan pertanyaan terlebih dahulu.' });
        return;
      }

      if (question.length > 1000) {
        res.status(400).json({ error: 'Pertanyaan terlalu panjang. Mohon ringkas maksimal 1000 karakter.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({
          error: 'Kunci layanan AI belum dikonfigurasi pada server. Silakan hubungi pengelola sistem.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: question,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.2,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'Maaf, asisten belum menghasilkan jawaban. Silakan coba ketuk tombol kirim lagi.',
        });
        return;
      }

      res.json({ answer });
    } catch (error) {
      console.error('Error in /api/ask:', error);
      const rawMsg = error instanceof Error ? error.message : String(error);
      let message =
        'Maaf, terjadi kendala saat menghubungi Asisten Majelis. Silakan coba beberapa saat lagi.';

      if (/API_KEY|API key|UNAUTHENTICATED|PERMISSION_DENIED|401|403/i.test(rawMsg)) {
        message =
          'Kunci API Gemini tidak valid atau belum memiliki izin. Mohon periksa pengaturan GEMINI_API_KEY di panel Secrets.';
      } else if (/429|RESOURCE_EXHAUSTED|quota|rate limit/i.test(rawMsg)) {
        message =
          'Batas penggunaan layanan AI sedang penuh. Mohon tunggu beberapa saat lalu coba tanyakan kembali.';
      } else if (/fetch|ENOTFOUND|ECONNREFUSED|ETIMEDOUT|network/i.test(rawMsg)) {
        message =
          'Tidak dapat terhubung ke layanan AI. Periksa koneksi internet lalu coba lagi.';
      } else if (rawMsg) {
        message = `Kendala layanan AI: ${rawMsg}`;
      }

      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Aplikasi belum dibangun (dist/index.html tidak ditemukan).');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Panduan Praktis Majelis GKJ berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
