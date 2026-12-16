import { PageAction } from '../1-abstraction/PageAction';

// 2. ENCAPSULATION: Locator is private; action methods are public
export class LoginPage implements PageAction {
  private usernameBox = '#username'; // Hidden from test files

  open(): void {
    console.log('Opening login page');
  }

  // 4. POLYMORPHISM (Overloading): Same method name, different inputs
  login(user: string): void;
  login(user: string, pass: string): void;
  login(user: string, pass?: string): void {
    if (pass) {
      console.log(`Logging in ${this.usernameBox} as ${user} with password`);
    } else {
      console.log(`Logging in ${this.usernameBox} as ${user}`);
    }
  }
}

if (require.main === module) {
  const page = new LoginPage();
  page.open();
  page.login('admin', '1234');
  // page.usernameBox  <-- Error! Private property cannot be accessed outside LoginPage
}
