import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JorgeMartinez } from './jorge-martinez';

describe('JorgeMartinez', () => {
  let component: JorgeMartinez;
  let fixture: ComponentFixture<JorgeMartinez>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JorgeMartinez]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JorgeMartinez);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
