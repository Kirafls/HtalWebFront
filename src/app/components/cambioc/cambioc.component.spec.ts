import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CambiocComponent } from './cambioc.component';

describe('CambiocComponent', () => {
  let component: CambiocComponent;
  let fixture: ComponentFixture<CambiocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CambiocComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CambiocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
