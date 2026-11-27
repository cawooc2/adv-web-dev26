import { createClient } from '@supabase/supabase-js';

    const supabaseUrl = 'https://fvpcinmqpbyxyboxltdh.supabase.co';
    const supabaseAnonKey = 'sb_publishable_37IbFVItpQXhvFp0On-WKQ_yrHUMHek';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);