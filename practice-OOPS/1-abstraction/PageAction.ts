// 1. ABSTRACTION (Interface): Contract for any page
export interface PageAction {
  open(): void;
}

// Any class implementing PageAction MUST provide open()
class SamplePage implements PageAction {
  open(): void {
    console.log('Opening sample page via PageAction contract');
  }
}

if (require.main === module) {
  const page: PageAction = new SamplePage();
  page.open();
}
