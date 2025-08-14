import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { BrowserModule } from '@angular/platform-browser';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contato', component: ContactComponent },
  { path: 'sobre', component: AboutComponent },
  { path: '**', redirectTo: '' }
];

