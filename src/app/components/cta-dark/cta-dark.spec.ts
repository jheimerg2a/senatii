import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CtaDark } from './cta-dark';

describe('CtaDark', () => {
  let component: CtaDark;
  let fixture: ComponentFixture<CtaDark>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CtaDark],
    }).compileComponents();

    fixture = TestBed.createComponent(CtaDark);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
