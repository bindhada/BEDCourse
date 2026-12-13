# Week 15 – API Testing with Playwright

## Setup
- Installed Playwright using `npm init playwright@latest`.
- Selected JavaScript.
- Created the `tests` folder.
- Configured the Toolshop API as the base URL.
- Kept Chromium as the only browser project.

## Exercise 1: Explore the API

### 1. What is the products endpoint URL, and what are three fields every product has?

URL: https://api.practicesoftwaretesting.com/products

Three product fields are:
- `name`
- `description`
- `price`

Other fields include `id`.

### 2. The website and API show the same products. Why?

The Toolshop website gets its product data from the API. The website sends requests to the API and displays the product information returned in the response.

### 3. What does the Playwright report show, and how does it help?

The HTML report shows the test names, pass or fail status, execution time, and test file location. When a test fails, it provides error messages and debugging information to help identify the problem.

## Exercise 3: One product

### 1. Which status code did a nonexistent product return? Was it expected?

The API returned HTTP 404 Not Found with the message "Requested item not found". This was expected because the requested product does not exist.

## Exercise 4: Logging in

### 1. Why is it important to test the wrong password and the missing token too?

These tests verify that the API rejects unauthorized requests. They help ensure that users cannot access protected information with incorrect credentials or without a valid authentication token. Testing only successful login would not verify these security protections.

## Exercise 5: Pagination

### 1. Why does the API split a long product list into pages?

Pagination limits the number of products returned in one response. This reduces response size, saves bandwidth, improves performance, and makes large product lists easier to navigate.
