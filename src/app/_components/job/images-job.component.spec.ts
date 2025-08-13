import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagesJobComponent } from './images-job.component';

describe('ImagesJobComponent', () => {
  let component: ImagesJobComponent;
  let fixture: ComponentFixture<ImagesJobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagesJobComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagesJobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
