import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissingsTraceability } from './missings-traceability';

describe('MissingsTraceability', () => {
  let component: MissingsTraceability;
  let fixture: ComponentFixture<MissingsTraceability>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissingsTraceability]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissingsTraceability);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
