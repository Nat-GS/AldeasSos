import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Potencia3Component } from './potencia3.component';

describe('Potencia3Component', () => {
  let component: Potencia3Component;
  let fixture: ComponentFixture<Potencia3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Potencia3Component]
    });
    fixture = TestBed.createComponent(Potencia3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
