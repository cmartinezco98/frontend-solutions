import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissingsManagement } from './missings-management';

describe('MissingsManagement', () => {
  let component: MissingsManagement;
  let fixture: ComponentFixture<MissingsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissingsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissingsManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
