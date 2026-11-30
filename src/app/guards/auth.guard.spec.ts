import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Router, provideRouter } from '@angular/router';

import { AuthService } from '../services/auth.service';

import { authGuard, guestGuard } from './auth.guard';

describe('auth guards', () => {
  const isLoggedIn = signal(false);
  const route = {} as ActivatedRouteSnapshot;
  const state = {} as RouterStateSnapshot;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: AuthService, useValue: { isLoggedIn } }],
    });
  });

  function run(guard: typeof authGuard): unknown {
    return TestBed.runInInjectionContext(() => guard(route, state));
  }

  it('authGuard lets a logged-in user through', () => {
    isLoggedIn.set(true);
    expect(run(authGuard)).toBe(true);
  });

  it('authGuard sends a guest to the login page', () => {
    isLoggedIn.set(false);
    expect(run(authGuard)).toEqual(TestBed.inject(Router).parseUrl('/login'));
  });

  it('guestGuard lets a guest through', () => {
    isLoggedIn.set(false);
    expect(run(guestGuard)).toBe(true);
  });

  it('guestGuard sends a logged-in user to home', () => {
    isLoggedIn.set(true);
    expect(run(guestGuard)).toEqual(TestBed.inject(Router).parseUrl('/home'));
  });
});
