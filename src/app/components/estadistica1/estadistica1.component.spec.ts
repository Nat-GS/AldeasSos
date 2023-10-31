import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estadistica1Component } from './estadistica1.component';

describe('Estadistica1Component', () => {
  let component: Estadistica1Component;
  let fixture: ComponentFixture<Estadistica1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Estadistica1Component]
    });
    fixture = TestBed.createComponent(Estadistica1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
