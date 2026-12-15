# Playwright TypeScript Starter Framework & OOP QA Cheat Sheet

A simple starter Playwright + TypeScript test automation framework with Allure reporting and multi-browser execution (Chrome & Edge).

---

## Quick 4-Line QA Cheat Sheet (Matched to Your Files)

| OOP Concept | 1-Line Tester Definition | Where in Your Project |
| :--- | :--- | :--- |
| **Encapsulation** | Hide `private` selectors inside a Page Object; expose clean methods like `login()`. | [`pages/LoginPage.ts`](pages/LoginPage.ts) |
| **Inheritance** | Reuse shared helpers/setup from a parent class (`BasePage` / `BaseTest`) via `extends`. | *(Optional when you add more pages)* |
| **Abstraction** | Tests say *what* to do (`loginPage.login()`), hiding *how* Playwright clicks/fills. | [`tests/login.spec.ts`](tests/login.spec.ts) → [`pages/LoginPage.ts`](pages/LoginPage.ts) |
| **Polymorphism** | One test/interface runs against multiple implementations (Chrome vs. Edge, or Device A vs. Device B). | [`playwright.config.ts`](playwright.config.ts) (`chrome` & `edge`) |

---

## OOP Concepts for QA Testers (Definitions & Code Examples)

### 1. Encapsulation
- **Tester Definition:** Hiding locators (`private` selectors) and internal page details inside a Page Object class, and exposing only clean action methods (like `login()`) to test files.
- **Why testers use it:** If a UI selector changes, you update it in **one** Page Object file instead of fixing 50 test scripts.

**Example:**
```ts
import { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-btn');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

---

### 2. Inheritance
- **Tester Definition:** Sharing common setup, teardown, or helper methods (like `openUrl()`, `click()`, screenshots on failure) in a parent class (`BasePage` or `BaseTest`) so child classes (`LoginPage`, `DashboardPage`) reuse them using `extends`.
- **Why testers use it:** Eliminates duplicate setup and helper code across every Page Object and test class.

**Example:**
```ts
import { Page } from '@playwright/test';

class BasePage {
  constructor(protected readonly page: Page) {}

  async openUrl(url: string): Promise<void> {
    await this.page.goto(url);
  }
}

class LoginPage extends BasePage {
  async open(): Promise<void> {
    await this.openUrl('/login'); // inherited from BasePage
  }
}
```

---

### 3. Abstraction
- **Tester Definition:** Showing **what** a test or helper can do while hiding **how** it works under the hood—either through simple Page Object methods (tests call `loginPage.login()`, hiding Playwright clicks/waits) or an `interface` / `abstract class` that defines required methods without implementation.
- **Why testers use it:** Keeps test scripts clean, readable like English, and independent of underlying tool or API details.

**Example (Clean Test Calling Page Object):**
```ts
// tests/login.spec.ts — says WHAT to test, hides HOW Playwright fills/clicks
await loginPage.open();
await loginPage.login(env.username, env.password);
await loginPage.expectWelcomeMessage(`Welcome, ${env.username}`);
```

**Example (Interface Contract):**
```ts
interface ApiClient {
  get(path: string): Promise<number>; // contract only
}

class PlaywrightApiClient implements ApiClient {
  async get(path: string): Promise<number> {
    const res = await fetch(path);
    return res.status;
  }
}
```

---

### 4. Polymorphism
- **Tester Definition:** **"One interface, many forms"** — multiple implementations share the **same method names** with **different behavior**, so one test works with any of them using the exact same call without changing test code.
- **Why testers use it:** Lets you write **one** test flow that runs across different browsers (Chrome vs. Edge), device types, platforms (Android vs. iOS), or connection protocols without `if/else` checks in the test.

**Example 1 — Cross-Browser Polymorphism in Playwright (`playwright.config.ts`):**
`tests/login.spec.ts` and `pages/LoginPage.ts` stay identical while Playwright swaps the underlying browser (`chrome` vs `msedge`):
```ts
projects: [
  {
    name: 'chrome',
    use: { ...devices['Desktop Chrome'], channel: 'chrome' },
  },
  {
    name: 'edge',
    use: { ...devices['Desktop Edge'], channel: 'msedge' },
  },
],
```

**Example 2 — Using `interface` + `implements` (Different Actions, `void` Return):**
```ts
interface DeviceConnection {
  connect(): Promise<void>;
}

class UsbConnection implements DeviceConnection {
  async connect(): Promise<void> {
    console.log('Connecting via USB cable...');
  }
}

class BluetoothConnection implements DeviceConnection {
  async connect(): Promise<void> {
    console.log('Pairing over Bluetooth...');
  }
}

async function startTest(connection: DeviceConnection) {
  await connection.connect(); // same call works for both
}
```

**Example 3 — Using `extends` (Method Overriding, No `interface` Needed):**
```ts
class BaseDevice {
  async connect(): Promise<void> {
    console.log('Connecting using default protocol...');
  }
}

class UsbDevice extends BaseDevice {
  async connect(): Promise<void> {
    console.log('Connecting via USB cable...');
  }
}

class BluetoothDevice extends BaseDevice {
  async connect(): Promise<void> {
    console.log('Pairing over Bluetooth...');
  }
}
```

### Reusability vs. Polymorphism (Common Confusion)

| Concept | What it looks like | Simple Example |
| :--- | :--- | :--- |
| **Reusability** | **1 class** used in **2 test files** | `LoginPage` used in `login.spec.ts` and `checkout.spec.ts` |
| **Polymorphism** | **2+ implementations** with the **same interface/method**, used by **1 test** | `chrome` and `edge` both implement Playwright's `Page`, and `login.spec.ts` runs identically on both |

---

## How `playwright.config.ts` Runs Chrome & Edge Automatically

```text
npm test
  │
  ▼
1. Reads playwright.config.ts (automatically found in the root folder)
  │
  ├──▶ testDir: './tests'  ──▶ Finds 2 tests in tests/login.spec.ts
  │
  └──▶ projects: [chrome, edge]  ──▶ Multiplies: 2 tests × 2 browsers = 4 runs
         │
         ├──▶ Run 1 & 2: Launches Chrome (channel: 'chrome')
         │      └─ passes Chrome's `page` into: test('...', async ({ page }) => ...)
         │
         └──▶ Run 3 & 4: Launches Edge (channel: 'msedge')
                └─ passes Edge's `page` into: test('...', async ({ page }) => ...)
```

1. **Auto-discovery:** Playwright CLI always loads `playwright.config.ts` from the project root first.
2. **Project multiplication:** Every entry inside `projects: [...]` runs all tests in `testDir` with that browser configuration.
3. **Fixture injection (`{ page }`):** Playwright launches the configured browser, opens a fresh tab (`page`), and injects it into `async ({ page }) =>` in `tests/login.spec.ts`.
4. **Filtering (`--project`):** Running `npm run test:chrome` (`playwright test --project=chrome`) skips `edge` and runs only `chrome`.

---

## Who Builds What in a Real QA Team?

| Layer | Files | Who Builds It |
| :--- | :--- | :--- |
| **Product / App Under Test** | `mock-server.ts` *(demo only)* | **Developers** build the real app/APIs in real projects |
| **Framework & Config (Once)** | `package.json`, `playwright.config.ts`, `tsconfig.json`, `config/env.ts` | **Senior QA / SDET** sets up once at project start |
| **Day-to-Day Testing (Every Sprint)** | `pages/LoginPage.ts`, `tests/login.spec.ts` | **QA Automation Tester** creates/updates every sprint |

---

## Project Structure

```text
├── config/
│   └── env.ts            # Base URL and test credentials
├── pages/
│   └── LoginPage.ts      # Private locators + public login/assertion methods
├── tests/
│   └── login.spec.ts     # Login tests calling LoginPage (no raw selectors)
├── mock-server.ts        # Local test login page so tests run offline
├── playwright.config.ts  # Playwright projects (Chrome & Edge) + Allure reporter
├── tsconfig.json         # TypeScript compiler configuration
└── package.json          # Test and Allure report scripts
```

## How to Run Tests & Allure Reports

```bash
npm install               # Install dependencies (first time only)
npm run typecheck         # Check TypeScript types
npm test                  # Run all tests on BOTH Chrome and Edge
npm run test:chrome       # Run all tests on Chrome only
npm run test:edge         # Run all tests on Edge only
npm run test:headed       # Run tests with visible browser window
npm run allure:generate   # Generate Allure HTML report in allure-report/
npm run allure:open       # Open Allure HTML report in browser
```
