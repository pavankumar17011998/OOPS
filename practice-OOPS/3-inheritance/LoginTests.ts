import { LoginPage } from '../2-encapsulation/LoginPage';
import { BaseTest } from './BaseTest';

// 3. INHERITANCE (Child): Reuses baseUrl from BaseTest via "extends"
export class LoginTests extends BaseTest {
  runTest(): void {
    console.log(`Testing on ${this.baseUrl}`);
    const page = new LoginPage();
    page.open();
    page.login('admin', '1234');
  }
}

if (require.main === module) {
  const test = new LoginTests();
  test.runTest();
}
