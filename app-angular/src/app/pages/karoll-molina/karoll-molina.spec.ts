import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KarollMolina } from './karoll-molina';

describe('KarollMolina', () => {
  let component: KarollMolina;
  let fixture: ComponentFixture<KarollMolina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KarollMolina]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KarollMolina);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
