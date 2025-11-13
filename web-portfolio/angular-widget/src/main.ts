import 'zone.js';
import '@webcomponents/custom-elements';
import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { AppComponent } from './app/app.component';

createApplication({ providers: [] })
  .then((app) => {
    const element = createCustomElement(AppComponent, { injector: app.injector });

    if (!customElements.get('developer-showcase')) {
      customElements.define('developer-showcase', element);
    }
  })
  .catch((error) => console.error(error));
