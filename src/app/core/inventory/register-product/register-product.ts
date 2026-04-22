import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';

@Component({
  selector: 'app-register-product',
  templateUrl: './register-product.html',
  styleUrl: './register-product.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterProduct implements OnInit {

  ngOnInit(): void { 

  }

}
