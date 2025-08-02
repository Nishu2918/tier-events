import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { type Database } from "@/utils/supabase/types";

export function createClient() {
  return createServerComponentClient<Database>({
    cookies,
  });
}
