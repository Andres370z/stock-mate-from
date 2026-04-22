import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';

@Component({
  selector: 'app-check',
  standalone: true,
  imports: [],
  templateUrl: './check.html',
  styleUrl: './check.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Check implements OnInit {

  ngOnInit(): void { }

}
