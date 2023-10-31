import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estadistica2Component } from './estadistica2.component';

describe('Estadistica2Component', () => {
  let component: Estadistica2Component;
  let fixture: ComponentFixture<Estadistica2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Estadistica2Component]
    });
    fixture = TestBed.createComponent(Estadistica2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
