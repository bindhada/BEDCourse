
import { test, expect } from "@playwright/test";

const email = "customer@practicesoftwaretesting.com";
const password = "welcome01";

test("POST /users/login returns an access token", async ({ request }) => {
  const res = await request.post("/users/login", {
    data: { email, password },
  });

  expect(res.status()).toBe(200);

  const body = await res.json();

  expect(body.access_token).toBeTruthy();
});

test("POST /users/login rejects a wrong password", async ({ request }) => {
  const res = await request.post("/users/login", {
    data: {
      email,
      password: "wrong-password",
    },
  });

  expect(res.status()).toBe(401);
});

test("GET /users/me returns the logged-in customer", async ({ request }) => {
  const loginResponse = await request.post("/users/login", {
    data: { email, password },
  });

  const loginBody = await loginResponse.json();
  const token = loginBody.access_token;

  const res = await request.get("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  expect(res.status()).toBe(200);

  const body = await res.json();

  expect(body.email).toBe(email);
});

test("GET /users/me rejects a missing token", async ({ request }) => {
  const res = await request.get("/users/me");

  expect(res.status()).toBe(401);
});
