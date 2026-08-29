import { describe, expect, it } from 'vitest';
import { getAuthErrorMessage } from './use-account-sync.js';

describe('认证错误提示', () => {
  it('区分限流、回调白名单和邮件服务配置问题', () => {
    expect(getAuthErrorMessage({ status: 429, message: 'rate limit exceeded' })).toContain('过于频繁');
    expect(getAuthErrorMessage({ message: 'redirect_to_not_allowed' })).toContain('白名单');
    expect(getAuthErrorMessage({ message: 'Error sending confirmation email' })).toContain('SMTP');
    expect(getAuthErrorMessage({ status: 540, message: 'Project paused' })).toContain('项目已暂停');
  });

  it('保留未知发送错误便于定位', () => {
    expect(getAuthErrorMessage({ message: 'temporary provider error' })).toBe('验证码发送失败：temporary provider error');
    expect(getAuthErrorMessage({ message: 'otp_expired' }, 'verify')).toContain('不正确或已过期');
  });
});
