import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { AuthService } from './auth.service';

function setup(): AuthService {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
  });
  return TestBed.inject(AuthService);
}

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts without a session', () => {
    const service = setup();

    expect(service.isLoggedIn()).toBe(false);
    expect(service.user()).toBeNull();
  });

  it('keeps the session after login, also in a new instance (page reload)', async () => {
    const service = setup();

    await firstValueFrom(service.login({ username: 'ana', password: 'secret' }));

    expect(service.isLoggedIn()).toBe(true);
    expect(service.user()).toEqual({ id: 1, username: 'ana' });

    TestBed.resetTestingModule();
    const restored = setup();
    expect(restored.isLoggedIn()).toBe(true);
    expect(restored.user()?.username).toBe('ana');
  });

  it('clears the session and goes to the login page on logout', async () => {
    const service = setup();
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    await firstValueFrom(service.login({ username: 'ana', password: 'secret' }));

    service.logout();

    expect(service.isLoggedIn()).toBe(false);
    expect(service.user()).toBeNull();
    expect(localStorage.length).toBe(0);
    expect(navigate).toHaveBeenCalledWith('/login', { replaceUrl: true });
  });
});
