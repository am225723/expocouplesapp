const ENV = {
  dev: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
  staging: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
  prod: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
};

function getEnvVars() {
  if (__DEV__) {
    return ENV.dev;
  } else if (process.env.EXPO_PUBLIC_ENV === 'staging') {
    return ENV.staging;
  } else if (process.env.EXPO_PUBLIC_ENV === 'prod') {
    return ENV.prod;
  }
  return ENV.dev;
}

export default getEnvVars();
