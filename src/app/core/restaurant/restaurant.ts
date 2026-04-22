import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';

@Component({
  selector: 'app-restaurant',
  standalone: true,
  imports: [],
  templateUrl: './restaurant.html',
  styleUrl: './restaurant.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Restaurant implements OnInit {

  ngOnInit(): void { }

}
