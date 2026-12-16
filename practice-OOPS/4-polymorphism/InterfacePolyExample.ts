import { PageAction } from '../1-abstraction/PageAction';
import { LoginPage } from '../2-encapsulation/LoginPage';

// Another class implementing the same PageAction interface
class DashboardPage implements PageAction {
  open(): void {
    console.log('Opening dashboard page');
  }
}

// 4B. POLYMORPHISM (Interface): One function works with ANY PageAction
function openAnyPage(page: PageAction): void {
  page.open();
}

openAnyPage(new LoginPage());
openAnyPage(new DashboardPage());
