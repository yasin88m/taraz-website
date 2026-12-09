// Public Supabase configuration for Taraz website and admin panel.
// Only the public project URL and publishable key are stored here.
// Privileged operations run exclusively inside the `admin-users` Supabase Edge Function.
(function (global) {
  global.TARAZ_SUPABASE_CONFIG = {
    url: 'https://qozpiccvxunxwmbtkjhu.supabase.co',
    publishableKey: 'sb_publishable_PpQBfTOzff6IfOxEouZYpw_utqD3EKC',
    adminFunctionName: 'admin-users',
  };
})(typeof window !== 'undefined' ? window : globalThis);
