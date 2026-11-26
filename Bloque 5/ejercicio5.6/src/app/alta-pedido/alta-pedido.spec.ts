import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AltaPedido } from './alta-pedido';

describe('AltaPedido', () => {
  let component: AltaPedido;
  let fixture: ComponentFixture<AltaPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AltaPedido],
    }).compileComponents();

    fixture = TestBed.createComponent(AltaPedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
