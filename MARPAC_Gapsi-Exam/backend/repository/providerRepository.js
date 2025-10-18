// Desarrollado por: Martha Alvarez
// Patrón de repositorio: maneja las operaciones de archivos de la BD

const fs = require('fs-extra');
const path = require('path');
const DB_PATH = path.join(__dirname, '..', 'bd.json');

async function readDB() {
  const exists = await fs.pathExists(DB_PATH);
  if (!exists) await fs.writeJSON(DB_PATH, { providers: [] }, { spaces: 2 });
  const data = await fs.readJSON(DB_PATH);
  if (!data.providers) data.providers = [];
  return data;
}

async function writeDB(data) {
  await fs.writeJSON(DB_PATH, data, { spaces: 2 });
}

module.exports = {
  async listAll() {
    const db = await readDB();
    return db.providers;
  },
  async paginate(page = 1, limit = 10) {
    const providers = await this.listAll();
    const total = providers.length;
    const start = (page - 1) * limit;
    return { total, providers: providers.slice(start, start + limit) };
  },
  async add(provider) {
    const db = await readDB();
    db.providers.unshift(provider);
    await writeDB(db);
    return provider;
  },
  async removeById(id) {
    const db = await readDB();
    const idx = db.providers.findIndex(p => p.id === id);
    if (idx === -1) return null;
    const removed = db.providers.splice(idx, 1)[0];
    await writeDB(db);
    return removed;
  },
  async existsByName(name) {
    const providers = await this.listAll();
    return providers.some(p => p.name.trim().toLowerCase() === name.trim().toLowerCase());
  }
};