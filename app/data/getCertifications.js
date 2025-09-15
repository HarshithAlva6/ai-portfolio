import { promises as fs } from 'fs';
import path from 'path';
import { certificationsMeta } from './certifications-meta.js';

export async function getCertifications() {
  const certDir = path.join(process.cwd(), 'public', 'certifications');
  let files = [];
  try {
    files = await fs.readdir(certDir);
  } catch {
    // If the folder doesn't exist, return only metadata
    return Object.values(certificationsMeta);
  }
  const allowedExt = ['.pdf', '.jpg', '.jpeg', '.png', '.webp'];
  const certFiles = files.filter(f => allowedExt.some(ext => f.toLowerCase().endsWith(ext)));
  const certMap = {};
  certFiles.forEach(filename => {
    const ext = path.extname(filename).toLowerCase();
    const base = path.basename(filename, ext);
    if (!certMap[base]) certMap[base] = { name: base };
    if ([".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
      certMap[base].image = `/certifications/${filename}`;
    } else if (ext === ".pdf") {
      certMap[base].pdf = `/certifications/${filename}`;
    }
    if (certificationsMeta[base]) {
      Object.assign(certMap[base], certificationsMeta[base]);
    }
  });
  // Add any metadata-only certs not found in files
  Object.keys(certificationsMeta).forEach(base => {
    if (!certMap[base]) {
      certMap[base] = { ...certificationsMeta[base] };
    }
  });
  return Object.values(certMap);
}
