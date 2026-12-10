import { products, generateId } from "../data/products.js";

const isNonNegativeNumber = (value) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

const isNonNegativeInteger = (value) =>
  Number.isInteger(value) && value >= 0;

const isObjectBody = (body) => body !== null && typeof body === "object" && !Array.isArray(body);

const notFound = (res) =>
  res.status(404).json({ message: "Không tìm thấy sản phẩm" });

export function getAll(req, res) {
  const keyword = typeof req.query.keyword === "string" ? req.query.keyword.toLowerCase() : "";
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const result = products.filter(
    (product) =>
      product.name.toLowerCase().includes(keyword) &&
      (!category || product.category === category),
  );
  res.json(result);
}

export function getById(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) {
    return notFound(res);
  }
  res.json(product);
}

export function create(req, res) {
  if (!isObjectBody(req.body)) {
    return res.status(400).json({
      message: "Thiếu name, category hoặc price không hợp lệ",
    });
  }
  const { name, price, category, stock = 0 } = req.body;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    !isNonNegativeNumber(price) ||
    typeof category !== "string" ||
    !category.trim() ||
    !isNonNegativeInteger(stock)
  ) {
    return res.status(400).json({
      message: "Thiếu name, category hoặc price không hợp lệ",
    });
  }

  const product = {
    id: generateId(),
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
  };
  products.push(product);
  res.status(201).json(product);
}

export function update(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) {
    return notFound(res);
  }

  if (!isObjectBody(req.body)) {
    return res.status(400).json({ message: "Dữ liệu sản phẩm không hợp lệ" });
  }
  const updates = req.body;
  if (
    (Object.hasOwn(updates, "name") &&
      (typeof updates.name !== "string" || !updates.name.trim())) ||
    (Object.hasOwn(updates, "price") && !isNonNegativeNumber(updates.price)) ||
    (Object.hasOwn(updates, "category") &&
      (typeof updates.category !== "string" || !updates.category.trim())) ||
    (Object.hasOwn(updates, "stock") && !isNonNegativeInteger(updates.stock))
  ) {
    return res.status(400).json({ message: "Dữ liệu sản phẩm không hợp lệ" });
  }

  for (const key of ["name", "price", "category", "stock"]) {
    if (Object.hasOwn(updates, key)) {
      product[key] = key === "name" || key === "category" ? updates[key].trim() : updates[key];
    }
  }
  res.json(product);
}

export function updateStock(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) {
    return notFound(res);
  }

  if (!isObjectBody(req.body)) {
    return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  }
  const { stock } = req.body;
  if (!isNonNegativeInteger(stock) || Object.keys(req.body).length !== 1) {
    return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  }

  product.stock = stock;
  res.json(product);
}

export function getCategories(_req, res) {
  res.json([...new Set(products.map((product) => product.category))]);
}

export function remove(req, res) {
  const index = products.findIndex((product) => product.id === Number(req.params.id));
  if (index === -1) {
    return notFound(res);
  }
  products.splice(index, 1);
  res.status(204).end();
}
