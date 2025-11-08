import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceNewEditComponent } from './resource-new-edit.component';

describe('ResourceNewEditComponent', () => {
  let component: ResourceNewEditComponent;
  let fixture: ComponentFixture<ResourceNewEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourceNewEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResourceNewEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
