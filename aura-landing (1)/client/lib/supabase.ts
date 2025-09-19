import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase env vars missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable authentication.",
  );
}

// If env vars are present, create a real client. Otherwise export a safe stub
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : ({
        auth: {
          // Returns an empty session
          async getSession() {
            return { data: { session: null } };
          },
          // onAuthStateChange should return an object with data.subscription.unsubscribe()
          onAuthStateChange(_: any) {
            return {
              data: {
                subscription: {
                  unsubscribe() {
                    /* no-op */
                  },
                },
              },
            };
          },
          async signInWithPassword() {
            return { error: { message: "Supabase not configured" } };
          },
          async signUp() {
            return { error: { message: "Supabase not configured" } };
          },
          async signInWithOAuth() {
            return { error: { message: "Supabase not configured" } };
          },
          async signOut() {
            return { error: { message: "Supabase not configured" } };
          },
        },
      } as any);
