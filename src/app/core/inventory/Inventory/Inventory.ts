import { ChangeDetectionStrategy, Component, inject, type OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [],
  templateUrl: './Inventory.html',
  styleUrl: './Inventory.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inventory implements OnInit {
  private _router = inject(Router);

  ngOnInit(): void {
  }

  navigate(){
    this._router.navigateByUrl('inventory/register-product');
  }

}
