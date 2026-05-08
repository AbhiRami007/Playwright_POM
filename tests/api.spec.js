import { test, expect } from "@playwright/test";

test("Get API request", async ({ request }) => {
  const response = await request.get("https://api.restful-api.dev/objects");
  expect(response.status()).toBe(200);
});

test("POST API request", async ({ request }) => {
  const response = await request.post("https://api.restful-api.dev/objects", {
    data: {
      name: "Apple MacBook Pro 16",
      year: 2019,
      price: 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
    },
  });
  expect(response.status()).toBe(200);
  const data = await response.text();
  expect(data).toContain("id");
});

test("PUT API request", async ({ request }) => {
  const response = await request.put(
    "https://api.restful-api.dev/objects/ff8081819d82fab6019e08cc718a17ac",
    {
      data: {
        name: "Apple MacBook Pro 16",
        data: {
          year: 2019,
          price: 2049.99,
          "CPU model": "Intel Core i9",
          "Hard disk size": "1 TB",
          color: "silver",
        },
      },
    }
  );
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data).toMatchObject({
    id: "ff8081819d82fab6019e08cc718a17ac",
    name: "Apple MacBook Pro 16",
    data: {
      year: 2019,
      price: 2049.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
      color: "silver",
    },
  });
});

test("PATCH API request", async ({ request }) => {
  const response = await request.patch(
    "https://api.restful-api.dev/objects/ff8081819d82fab6019e08cc718a17ac",
    {
      data: {
        name: "Apple MacBook Pro 16 (Updated Name)",
      },
    }
  );
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data).toMatchObject({
    id: "ff8081819d82fab6019e08cc718a17ac",
    name: "Apple MacBook Pro 16 (Updated Name)",
    data: {
      year: 2019,
      price: 2049.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
      color: "silver",
    },
  });
});

test("DELETE API request", async ({ request }) => {
  const response = await request.delete(
    "https://api.restful-api.dev/objects/ff8081819d82fab6019e08cc718a17ac"
  );
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data).toMatchObject({
    message:
      "Object with id = ff8081819d82fab6019e08cc718a17ac has been deleted.",
  });
});
