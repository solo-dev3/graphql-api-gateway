let items = [];
let nextId = 1;

exports.getAll = (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const start = (page - 1) * limit;
  const pageItems = items.slice(start, start + parseInt(limit));
  res.json({ data: pageItems, total: items.length, page: parseInt(page) });
};

exports.getById = (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
};

exports.create = (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const item = { id: nextId++, title, description: description || '', createdAt: new Date() };
  items.push(item);
  res.status(201).json(item);
};

exports.update = (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  Object.assign(item, req.body, { updatedAt: new Date() });
  res.json(item);
};

exports.remove = (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Item not found' });
  items.splice(index, 1);
  res.status(204).send();
};