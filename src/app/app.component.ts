import { Component, ChangeDetectionStrategy } from '@angular/core';
import type { NucleusPackageManager } from 'nucleus-angular';

import pkg from '../../package.json';
import { ExampleComponent } from './app.example';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
  public readonly defaultExample = '<darkmode-angular />';
  public readonly hiddenLabelExample = '<darkmode-angular [hiddenLabel]="true" />';
  public readonly cssExample = `body {
  --darkmode-color-primary: #dd0031;
  --darkmode-color-secondary: #34495e;
  --darkmode-color-text: #222;
  --darkmode-color-background: #fff;
}

body.darkmode {
  --darkmode-color-text: #fff;
  --darkmode-color-background: #222;
}`;
  public appVersion;
  public angularVersion;
  public configNucleus: {
    name: string;
    packageManagers: NucleusPackageManager[];
    github: string;
    npm: string;
    appVersion: string;
    angularVersion: string;
    stepsInstall: Array<{ name: string; language: string; content: string }>;
  };

  constructor() {
    this.appVersion = pkg.version;
    this.angularVersion = pkg.dependencies?.['@angular/core'].replace('^', '');
    this.configNucleus = {
      name: 'darkmode-angular',
      packageManagers: ['pnpm', 'yarn', 'bun'],
      github: 'https://github.com/livresaber/darkmode-angular',
      npm: 'https://www.npmjs.com/package/darkmode-angular',
      appVersion: this.appVersion,
      angularVersion: this.angularVersion,
      stepsInstall: [
        {
          name: 'Install',
          language: 'bash',
          content: 'npm install darkmode-angular',
        },
        {
          name: 'Usage',
          language: 'typescript',
          content: ExampleComponent,
        },
      ],
    };
  }
}
