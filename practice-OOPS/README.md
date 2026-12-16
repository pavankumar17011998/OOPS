# practice-OOPS

Easy, runnable TypeScript examples organized by each OOP concept.

## Folder Structure

| Concept | File(s) | What it demonstrates | Run Command |
| :--- | :--- | :--- | :--- |
| **1. Abstraction** | [`1-abstraction/PageAction.ts`](1-abstraction/PageAction.ts) | `interface PageAction` contract (`open()`) | `npm run oops:1` |
| **2. Encapsulation** | [`2-encapsulation/LoginPage.ts`](2-encapsulation/LoginPage.ts) | `private usernameBox` hidden inside `LoginPage` | `npm run oops:2` |
| **3. Inheritance** | [`3-inheritance/BaseTest.ts`](3-inheritance/BaseTest.ts), [`3-inheritance/LoginTests.ts`](3-inheritance/LoginTests.ts) | `LoginTests extends BaseTest` reusing `baseUrl` | `npm run oops:3` |
| **4A. Polymorphism (Overloading)** | [`4-polymorphism/OverloadingExample.ts`](4-polymorphism/OverloadingExample.ts) | `login(user)` vs `login(user, pass)` | `npm run oops:4a` |
| **4B. Polymorphism (Interface)** | [`4-polymorphism/InterfacePolyExample.ts`](4-polymorphism/InterfacePolyExample.ts) | `openAnyPage(page: PageAction)` for `LoginPage` & `DashboardPage` | `npm run oops:4b` |
| **All Together** | [`run-all.ts`](run-all.ts) | Runs all 4 concepts together end-to-end | `npm run oops:all` |
