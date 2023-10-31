import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapaCursoQuintoComponent } from './mapa-curso-quinto.component';

describe('MapaCursoQuintoComponent', () => {
  let component: MapaCursoQuintoComponent;
  let fixture: ComponentFixture<MapaCursoQuintoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MapaCursoQuintoComponent]
    });
    fixture = TestBed.createComponent(MapaCursoQuintoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
