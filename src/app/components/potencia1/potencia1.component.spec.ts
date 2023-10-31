import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Potencia1Component } from './potencia1.component';

describe('Potencia1Component', () => {
  let component: Potencia1Component;
  let fixture: ComponentFixture<Potencia1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Potencia1Component]
    });
    fixture = TestBed.createComponent(Potencia1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
