import { ComponentFixture, TestBed } from '@angular/core/testing';

import { todolist } from './todolist';

describe('Todolist', () => {
  let component: todolist;

  let fixture: ComponentFixture<todolist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [todolist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(todolist);

    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
