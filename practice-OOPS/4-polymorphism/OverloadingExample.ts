import { LoginPage } from '../2-encapsulation/LoginPage';

// 4A. POLYMORPHISM (Method Overloading): Same method name, different arguments
const page = new LoginPage();
page.open();

console.log('--- Call 1: username only ---');
page.login('admin');

console.log('--- Call 2: username + password ---');
page.login('admin', '1234');
