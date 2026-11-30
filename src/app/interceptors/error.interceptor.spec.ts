import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AuthService } from '../services/auth.service';
import { SystemService } from '../services/system.service';

import { errorInterceptor, getErrorMessage } from './error.interceptor';

describe('getErrorMessage', () => {
  it('uses the description returned by the API', () => {
    const error = new HttpErrorResponse({ status: 400, error: { description: 'Usuario bloqueado' } });
    expect(getErrorMessage(error)).toBe('Usuario bloqueado');
  });

  it('explains a connection error', () => {
    const error = new HttpErrorResponse({ status: 0 });
    expect(getErrorMessage(error)).toBe('No se ha podido conectar con el servidor.');
  });

  it('falls back to the HTTP status', () => {
    const error = new HttpErrorResponse({ status: 500, statusText: 'Server Error', error: null });
    expect(getErrorMessage(error)).toBe('El servidor ha respondido con un error (500 Server Error).');
  });
});

describe('errorInterceptor', () => {
  const isLoggedIn = signal(true);
  const logout = vi.fn();
  const showAlert = vi.fn().mockResolvedValue(undefined);
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    logout.mockClear();
    showAlert.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { isLoggedIn, logout } },
        { provide: SystemService, useValue: { showAlert } },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  it('shows the error and passes it on to the caller', () => {
    const onError = vi.fn();
    http.get('/api/items').subscribe({ error: onError });

    httpTesting
      .expectOne('/api/items')
      .flush({ description: 'No encontrado' }, { status: 404, statusText: 'Not Found' });

    expect(showAlert).toHaveBeenCalledWith('Error', 'No encontrado');
    expect(onError).toHaveBeenCalled();
    expect(logout).not.toHaveBeenCalled();
  });

  it('closes the session on a 401 with a logged-in user', () => {
    isLoggedIn.set(true);
    http.get('/api/items').subscribe({ error: () => undefined });

    httpTesting.expectOne('/api/items').flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(logout).toHaveBeenCalled();
    expect(showAlert).toHaveBeenCalledWith('Sesión caducada', 'Vuelve a iniciar sesión.');
  });
});
