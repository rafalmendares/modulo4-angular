import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { MapComponent, MarkerComponent, PopupComponent, provideMapboxGL } from 'ngx-mapbox-gl';

import { MAPBOX_ACCESS_TOKEN } from './core/mapbox.config';
import { MapaComponent } from './components/mapa/mapa.component';
import { Animacion } from './components/animacion/animacion';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RegistroClick } from './directives/registro-click';
import { StoreModule } from '@ngrx/store';
import { trackingReducer } from './store/tracking.reducer';
@NgModule({
 declarations: [App, MapaComponent, Animacion, RegistroClick],
  imports: [
    BrowserModule,
    AppRoutingModule,
    StoreModule.forRoot({ tracking: trackingReducer }),
    MapComponent,
    MarkerComponent,
    PopupComponent,
    BrowserAnimationsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideMapboxGL({
      accessToken: MAPBOX_ACCESS_TOKEN,
    }),
  ],
  bootstrap: [App],
})
export class AppModule {}
