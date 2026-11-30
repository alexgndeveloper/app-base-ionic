import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  const token = signal<string | null>('abc');
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { token } },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('adds the token to API requests', () => {
    token.set('abc');
    http.get(`${environment.apiUrl}/items`).subscribe();

    const req = httpTesting.expectOne(`${environment.apiUrl}/items`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush([]);
  });

  it('does not add the token to other URLs', () => {
    token.set('abc');
    http.get('assets/data/menu.json').subscribe();

    const req = httpTesting.expectOne('assets/data/menu.json');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush([]);
  });

  it('does not add the header without a session', () => {
    token.set(null);
    http.get(`${environment.apiUrl}/items`).subscribe();

    const req = httpTesting.expectOne(`${environment.apiUrl}/items`);
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush([]);
  });
});
