import { supabase } from '../supabase/client';

export const settingsService = {
  async getSettings(userId) {
    const { data, error } = await supabase
      .from('shop_settings')
      .select('*')
      .eq('owner_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
    return data;
  },

  async upsertSettings(userId, settings) {
    const { data, error } = await supabase
      .from('shop_settings')
      .upsert(
        {
          ...settings,
          owner_id: userId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'owner_id' }
      )
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
