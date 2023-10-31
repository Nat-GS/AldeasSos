import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Potencia2Component } from './potencia2.component';

describe('Potencia2Component', () => {
  let component: Potencia2Component;
  let fixture: ComponentFixture<Potencia2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Potencia2Component]
    });
    fixture = TestBed.createComponent(Potencia2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
