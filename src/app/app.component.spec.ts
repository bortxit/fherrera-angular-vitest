import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const appComponent = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;

    // console.log(appComponent.method1());
    // console.log(compiled.innerHTML);
    console.log(compiled.querySelector('a')?.innerHTML);

    expect(appComponent).toBeTruthy();
  });

  it(`should have the 'zoneless-calculator' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('zoneless-calculator');
  });

  it('should be 4', () => {
    // Arrange
    const num1 = 1;
    const num2 = 3;

    // Act
    const result = num1 + num2;

    // Assert
    // if (result !== 4) {
    //   throw new Error('El resultado debe de ser 4');
    // }
    expect(result).toBe(4);
  });

  // it('should render title', () => {
  //   const fixture = TestBed.createComponent(AppComponent);
  //   fixture.detectChanges();
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('h1')?.textContent).toContain(
  //     'Hello, zoneless-calculator'
  //   );
  // });

  it('should render router-outlet', () =>{
    const fixture = TestBed.createComponent(AppComponent);
    const compiled = fixture.nativeElement as HTMLElement;

    // console.log(compiled.innerHTML);
    const routerOutlet = compiled.querySelector('router-outlet');
    // console.log(routerOutlet);
    expect(routerOutlet).toBeTruthy();
  });

  it('should render router-outlet with css classes', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const compiled = fixture.nativeElement as HTMLElement;

    const divElement = compiled.querySelector('div');
    // console.log(divElement?.outerHTML);

    const mostHaveClasses = 'min-w-screen min-h-screen bg-slate-600 flex items-center justify-center px-5 py-5'.split(' ');
    // console.log(divElement?.classList.value);

    // expect(divElement?.classList.value).toBe(mostHaveClasses);
    divElement?.classList.forEach( className => {
      expect(mostHaveClasses).toContain(className)
    })
  });

  it('should render buy me a beer link', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const compiled = fixture.nativeElement as HTMLElement;

    const linkElement = compiled.querySelector('a');

    expect(linkElement).toBeTruthy(); // Sino no merece la pena hacer mas evaluaciones.

    expect(linkElement?.getAttribute('title')).toBe('Buy me a beer');
    expect(linkElement?.getAttribute('href')).toBe('https://www.buymeacoffee.com/scottwindon');
    expect(linkElement?.getAttribute('target')).toBe('_blank');
  });
});
