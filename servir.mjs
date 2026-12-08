// Servidor local para revisar dist/ antes de publicar: node servir.mjs
// Escucha solo en 127.0.0.1, nunca en la red.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(new URL('./dist/', import.meta.url)));
const PUERTO = Number(process.env.PORT) || 4321;
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

async function archivo(ruta) {
  try {
    const s = await stat(ruta);
    return s.isDirectory() ? { dir: true } : { ruta };
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const pedido = join(RAIZ, normalize(decodeURIComponent(pathname)));
  if (!pedido.startsWith(RAIZ)) {
    res.writeHead(403).end();
    return;
  }
  let encontrado = await archivo(pedido);
  if (encontrado?.dir) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${pathname}/` }).end();
      return;
    }
    encontrado = await archivo(join(pedido, 'index.html'));
  }
  const ruta = encontrado?.ruta ?? join(RAIZ, '404.html');
  res.writeHead(encontrado ? 200 : 404, { 'Content-Type': TIPOS[extname(ruta)] ?? 'application/octet-stream' });
  createReadStream(ruta).pipe(res);
}).listen(PUERTO, '127.0.0.1', () => {
  console.log(`Portafolio en http://127.0.0.1:${PUERTO}/  (inglés en /en/)`);
});
