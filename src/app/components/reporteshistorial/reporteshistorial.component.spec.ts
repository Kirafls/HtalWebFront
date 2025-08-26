import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteshistorialComponent } from './reporteshistorial.component';

describe('ReporteshistorialComponent', () => {
  let component: ReporteshistorialComponent;
  let fixture: ComponentFixture<ReporteshistorialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteshistorialComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteshistorialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
