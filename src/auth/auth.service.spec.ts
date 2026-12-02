import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;
  let jwtService: JwtService;

  beforeEach(() => {
    jwtService = new JwtService({ secret: 'test-secret' });
    authService = new AuthService(jwtService);
  });

  it('registers a new user and returns an accessToken', async () => {
    const result = await authService.register({
      fullName: 'Ali Valiyev',
      email: 'ali@uzum.uz',
      password: 'password123',
    });

    expect(result.user).toEqual({
      id: 1,
      fullName: 'Ali Valiyev',
      email: 'ali@uzum.uz',
    });
    expect(typeof result.accessToken).toBe('string');
    expect(result.accessToken.length).toBeGreaterThan(10);
  });

  it('throws ConflictException when registering with an existing email', async () => {
    await authService.register({
      fullName: 'Ali Valiyev',
      email: 'ali@uzum.uz',
      password: 'password123',
    });

    await expect(
      authService.register({
        fullName: 'Ali 2',
        email: 'ali@uzum.uz',
        password: 'password456',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('logs in a registered user with valid credentials', async () => {
    await authService.register({
      fullName: 'Ali Valiyev',
      email: 'ali@uzum.uz',
      password: 'password123',
    });

    const result = await authService.login({
      email: 'ali@uzum.uz',
      password: 'password123',
    });

    expect(result.user.email).toBe('ali@uzum.uz');
    expect(typeof result.accessToken).toBe('string');
  });

  it('throws UnauthorizedException on invalid password', async () => {
    await authService.register({
      fullName: 'Ali Valiyev',
      email: 'ali@uzum.uz',
      password: 'password123',
    });

    await expect(
      authService.login({
        email: 'ali@uzum.uz',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
