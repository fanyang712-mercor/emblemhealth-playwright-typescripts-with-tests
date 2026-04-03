import { test, expect } from '@playwright/test';
import { apiEndpoints } from '../utils/test-data';

test.describe('Public API / Endpoint Test Suite', () => {
  test('API01 - home page returns HTTP 200', async ({ request }) => {
    const response = await request.get(apiEndpoints.home);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('API02 - home page content type is HTML', async ({ request }) => {
    const response = await request.get(apiEndpoints.home);
    const contentType = response.headers()['content-type'] || '';
    expect(contentType).toContain('text/html');
  });

  test('API03 - robots.txt is reachable', async ({ request }) => {
    const response = await request.get(apiEndpoints.robots);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('API04 - robots.txt contains sitemap reference', async ({ request }) => {
    const response = await request.get(apiEndpoints.robots);
    const text = await response.text();
    expect(text).toContain('Sitemap: https://www.emblemhealth.com/sitemap.xml');
  });

  test('API05 - sitemap.xml is reachable', async ({ request }) => {
    const response = await request.get(apiEndpoints.sitemap);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });

  test('API06 - sitemap.xml content type is XML or text/xml compatible', async ({ request }) => {
    const response = await request.get(apiEndpoints.sitemap);
    const contentType = response.headers()['content-type'] || '';
    expect(contentType).toMatch(/xml|text\/plain|application\/octet-stream/i);
  });

  test('API07 - sitemap.xml body contains urlset or sitemapindex', async ({ request }) => {
    const response = await request.get(apiEndpoints.sitemap);
    const body = await response.text();
    expect(/urlset|sitemapindex/i.test(body)).toBeTruthy();
  });

  test('API08 - contact-us endpoint returns success', async ({ request }) => {
    const response = await request.get(apiEndpoints.contactUs);
    expect(response.ok()).toBeTruthy();
  });

  test('API09 - contact-us endpoint contains Member Services content', async ({ request }) => {
    const response = await request.get(apiEndpoints.contactUs);
    const body = await response.text();
    expect(body).toContain('Member Services');
  });

  test('API10 - providers endpoint returns success', async ({ request }) => {
    const response = await request.get(apiEndpoints.providers);
    expect(response.ok()).toBeTruthy();
  });

  test('API11 - providers endpoint contains provider-related content', async ({ request }) => {
    const response = await request.get(apiEndpoints.providers);
    const body = await response.text();
    expect(/Provider|PROVIDER PORTAL/i.test(body)).toBeTruthy();
  });

  test('API12 - legal information endpoint returns success', async ({ request }) => {
    const response = await request.get(apiEndpoints.legal);
    expect(response.ok()).toBeTruthy();
  });

  test('API13 - legal information endpoint contains legal disclaimer text', async ({ request }) => {
    const response = await request.get(apiEndpoints.legal);
    const body = await response.text();
    expect(body).toContain('The information on the EmblemHealth Web site is not intended to replace or modify');
  });

  test('API14 - important public endpoints are not server errors', async ({ request }) => {
    for (const endpoint of Object.values(apiEndpoints)) {
      const response = await request.get(endpoint);
      expect(response.status(), `${endpoint} should not return a 5xx`).toBeLessThan(500);
    }
  });

  test('API15 - home page response time is under 5 seconds', async ({ request }) => {
    const start = Date.now();
    const response = await request.get(apiEndpoints.home);
    const duration = Date.now() - start;
    expect(response.ok()).toBeTruthy();
    expect(duration).toBeLessThan(5000);
  });

  test('API16 - contact-us response time is under 5 seconds', async ({ request }) => {
    const start = Date.now();
    const response = await request.get(apiEndpoints.contactUs);
    const duration = Date.now() - start;
    expect(response.ok()).toBeTruthy();
    expect(duration).toBeLessThan(5000);
  });

  test('API17 - providers response time is under 5 seconds', async ({ request }) => {
    const start = Date.now();
    const response = await request.get(apiEndpoints.providers);
    const duration = Date.now() - start;
    expect(response.ok()).toBeTruthy();
    expect(duration).toBeLessThan(5000);
  });

  test('API18 - legal response time is under 5 seconds', async ({ request }) => {
    const start = Date.now();
    const response = await request.get(apiEndpoints.legal);
    const duration = Date.now() - start;
    expect(response.ok()).toBeTruthy();
    expect(duration).toBeLessThan(5000);
  });

  test('API19 - redirects, if any, still land on successful public content', async ({ request }) => {
    const response = await request.get('/contact-us', { maxRedirects: 10 });
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body.length).toBeGreaterThan(500);
  });

  test('API20 - selected public endpoints expose a content-type header', async ({ request }) => {
    for (const endpoint of [apiEndpoints.home, apiEndpoints.robots, apiEndpoints.sitemap]) {
      const response = await request.get(endpoint);
      expect(Object.keys(response.headers())).toContain('content-type');
    }
  });
});
