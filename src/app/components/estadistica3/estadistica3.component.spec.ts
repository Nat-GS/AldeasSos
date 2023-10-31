import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estadistica3Component } from './estadistica3.component';

describe('Estadistica3Component', () => {
  let component: Estadistica3Component;
  let fixture: ComponentFixture<Estadistica3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Estadistica3Component]
    });
    fixture = TestBed.createComponent(Estadistica3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
