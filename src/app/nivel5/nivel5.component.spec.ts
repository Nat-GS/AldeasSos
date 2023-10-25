import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nivel5Component } from './nivel5.component';

describe('Nivel5Component', () => {
  let component: Nivel5Component;
  let fixture: ComponentFixture<Nivel5Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Nivel5Component]
    });
    fixture = TestBed.createComponent(Nivel5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
