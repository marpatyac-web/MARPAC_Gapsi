// Desarrollado por: Martha Alvarez

const Koa = require('koa');
const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const { v4: uuidv4 } = require('uuid');
const repo = require('./repository/providerRepository');

const app = new Koa();
const router = new Router();
const APP_VERSION = '0.0.1';

// CORS middleware for development
app.use(async (ctx, next) => {
  ctx.set('Access-Control-Allow-Origin', '*');
  ctx.set('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  ctx.set('Access-Control-Allow-Headers', 'Content-Type');
  if (ctx.method === 'OPTIONS') {
    ctx.status = 204;
    return;
  }
  await next();
});
app.use(bodyParser());

// Welcome endpoint
router.get('/api/welcome', async (ctx) => {
  ctx.body = { message: 'Bienvenido Candidato 01' };
});

// Version endpoint
router.get('/api/version', async (ctx) => {
  ctx.body = { version: APP_VERSION };
});

// Obtener lista paginada de proveedores
router.get('/api/providers', async (ctx) => {
  const page = Math.max(1, parseInt(ctx.query.page) || 1);
  const limit = Math.max(1, parseInt(ctx.query.limit) || 10);
  const data = await repo.paginate(page, limit);
  ctx.body = {
    page,
    limit,
    total: data.total,
    providers: data.providers
  };
});

// Agregar proveedor
router.post('/api/providers', async (ctx) => {
  const { name, razonSocial, direccion } = ctx.request.body || {};
  if (!name || !razonSocial) {
    ctx.status = 400;
    ctx.body = { error: 'Campos requeridos: name y razonSocial.' };
    return;
  }
  const exists = await repo.existsByName(name);
  if (exists) {
    ctx.status = 409;
    ctx.body = { error: 'Proveedor duplicado.' };
    return;
  }
  const newProvider = {
    id: uuidv4(),
    name: name.trim(),
    razonSocial: razonSocial.trim(),
    direccion: direccion ? direccion.trim() : '',
    createdAt: new Date().toISOString()
  };
  await repo.add(newProvider);
  console.log('Proveedor agregado:', newProvider.name);
  ctx.status = 201;
  ctx.body = newProvider;
});

// Eliminar proveedor
router.delete('/api/providers/:id', async (ctx) => {
  const id = ctx.params.id;
  const removed = await repo.removeById(id);
  if (!removed) {
    ctx.status = 404;
    ctx.body = { error: 'Proveedor no encontrado.' };
    return;
  }
  console.log('Proveedor eliminado:', removed.id);
  ctx.body = {
    deleted: true,
    provider: removed
  };
});

// Monta rutas
app.use(router.routes()).use(router.allowedMethods());

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Gapsi backend running on http://localhost:${PORT}`);
});
