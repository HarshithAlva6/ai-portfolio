import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
  const certDir = path.join(process.cwd(), 'public', 'certifications');
  let files = [];
  try {
    files = await fs.readdir(certDir);
  } catch (e) {
    return new Response(JSON.stringify({ error: 'No certifications folder found.' }), { status: 404 });
  }
  // Include PDFs and common image formats
  const allowedExt = ['.pdf', '.jpg', '.jpeg', '.png', '.webp'];
  const certFiles = files.filter(f => allowedExt.some(ext => f.toLowerCase().endsWith(ext)));
  const data = certFiles.map(filename => ({
    title: filename.replace(/[-_]/g, ' ').replace(/\.(pdf|jpg|jpeg|png|webp)$/i, ''),
    link: `/certifications/${filename}`
  }));
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
