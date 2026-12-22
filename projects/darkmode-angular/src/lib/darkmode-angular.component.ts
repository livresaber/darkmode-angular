import { Component, Input, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'darkmode-angular',
    imports: [CommonModule],
    templateUrl: './darkmode-angular.component.html',
    styleUrls: ['./darkmode-angular.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    encapsulation: ViewEncapsulation.None
})
export class DarkmodeComponent implements OnInit {
  @Input() hiddenLabel: boolean | undefined;

  constructor() {}

  modeLocal = localStorage.getItem('darkmode');
  mode = this.modeLocal == null ? false : JSON.parse(this.modeLocal);

  toggleMode = () => {
    this.mode = !this.mode;
    this.setMode(this.mode);
  };

  setMode = (value: boolean) => {
    localStorage.setItem('darkmode', JSON.stringify(value));

    if (value) {
      document.body.classList.add('darkmode');
      document.body.classList.remove('lightmode');
    } else {
      document.body.classList.add('lightmode');
      document.body.classList.remove('darkmode');
    }
  };

  ngOnInit(): void {
    this.setMode(this.mode);
  }
}
