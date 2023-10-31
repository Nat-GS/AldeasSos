import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nivel6Component } from './nivel6.component';

describe('Nivel6Component', () => {
  let component: Nivel6Component;
  let fixture: ComponentFixture<Nivel6Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Nivel6Component]
    });
    fixture = TestBed.createComponent(Nivel6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
