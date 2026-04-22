import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';

@Component({
  selector: 'app-foot',
  standalone: true,
  imports: [],
  templateUrl: './foot.html',
  styleUrl: './foot.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Foot implements OnInit {

  ngOnInit(): void { }

}
