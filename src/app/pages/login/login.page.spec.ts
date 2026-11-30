import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { AuthService } from '../../services/auth.service';

import { LoginPage } from './login.page';

describe('LoginPage', () => {
  const login = vi.fn(() => of({ token: 't', user: { id: 1, username: 'ana' } }));
  let fixture: ComponentFixture<LoginPage>;
  let navigate: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    login.mockClear();
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [provideRouter([]), { provide: AuthService, useValue: { login } }],
    }).compileComponents();

    navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
  });

  function submit(): void {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit'));
  }

  it('does not log in with an empty form', () => {
    submit();

    expect(login).not.toHaveBeenCalled();
    expect(fixture.componentInstance['form'].touched).toBe(true);
  });

  it('logs in and goes to home with a valid form', () => {
    fixture.componentInstance['form'].setValue({ username: 'ana', password: 'secret' });

    submit();

    expect(login).toHaveBeenCalledWith({ username: 'ana', password: 'secret' });
    expect(navigate).toHaveBeenCalledWith('/home', { replaceUrl: true });
  });
});
