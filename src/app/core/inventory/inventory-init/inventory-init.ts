import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';

@Component({
  selector: 'app-inventory-init',
  templateUrl: './inventory-init.html',
  styleUrl: './inventory-init.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InventoryInit implements OnInit {

  ngOnInit(): void { }

}
