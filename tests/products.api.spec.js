
import { test, expect } from "@playwright/test";

test("GET /products returns status 200", async ({ request }) => {
  const res = await request.get("/products");

  expect(res.status()).toBe(200);
});

test("GET /products returns JSON", async ({ request }) => {
  const res = await request.get("/products");

  expect(res.headers()["content-type"]).toContain("application/json");
});

test("GET /products returns a non-empty array", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();

  expect(body.data).toBeInstanceOf(Array);
  expect(body.data.length).toBeGreaterThan(0);
});

test("First product has a name and price", async ({ request }) => {
  const res = await request.get("/products");
  const body = await res.json();

  expect(body.data[0].name).toBeTruthy();
  expect(body.data[0].price).toBeDefined();
});

test("GET /products/{id} returns the same product", async ({ request }) => {
  const listResponse = await request.get("/products");
  const listBody = await listResponse.json();

  const firstProduct = listBody.data[0];

  const productResponse = await request.get(`/products/${firstProduct.id}`);
  const productBody = await productResponse.json();

  expect(productResponse.status()).toBe(200);
  expect(productBody.name).toBe(firstProduct.name);
});

test("GET /products/does-not-exist returns 404", async ({ request }) => {
  const res = await request.get("/products/does-not-exist");
  const body = await res.json();

  expect(res.status()).toBe(404);
  expect(body.message).toBe("Requested item not found");
});

test("GET /products?page=2 returns the second page", async ({ request }) => {
  const res = await request.get("/products?page=2");
  const body = await res.json();

  expect(res.status()).toBe(200);
  expect(body.current_page).toBe(2);
  expect(body.data).toBeInstanceOf(Array);
  expect(body.data.length).toBeGreaterThan(0);
});

test("GET /products page 1 and page 2 contain different products", async ({ request }) => {
  const page1Response = await request.get("/products?page=1");
  const page2Response = await request.get("/products?page=2");

  const page1 = await page1Response.json();
  const page2 = await page2Response.json();

  const page1Ids = page1.data.map(product => product.id);
  const page2Ids = page2.data.map(product => product.id);

  expect(page1Ids).not.toEqual(page2Ids);
  expect(page1Ids.some(id => page2Ids.includes(id))).toBe(false);
});