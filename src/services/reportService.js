import { supabase } from '../supabase/client';
import { startOfDay, endOfDay, subDays, startOfMonth, endOfMonth, format } from 'date-fns';

export const reportService = {
  async getKPIData() {
    const todayStart = startOfDay(new Date()).toISOString();
    const todayEnd = endOfDay(new Date()).toISOString();

    const [todayAadhaar, todayPAN, pending, completed, total] = await Promise.all([
      supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false)
        .eq('service_type', 'Aadhaar')
        .gte('created_at', todayStart)
        .lte('created_at', todayEnd),
      supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false)
        .eq('service_type', 'PAN')
        .gte('created_at', todayStart)
        .lte('created_at', todayEnd),
      supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false)
        .eq('status', 'Pending'),
      supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false)
        .eq('status', 'Completed'),
      supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false),
    ]);

    return {
      todayAadhaar: todayAadhaar.count || 0,
      todayPAN: todayPAN.count || 0,
      pending: pending.count || 0,
      completed: completed.count || 0,
      total: total.count || 0,
    };
  },

  async getLast7DaysData() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayStart = startOfDay(date).toISOString();
      const dayEnd = endOfDay(date).toISOString();

      const { count } = await supabase
        .from('customers')
        .select('*', { count: 'exact', head: true })
        .eq('is_deleted', false)
        .gte('created_at', dayStart)
        .lte('created_at', dayEnd);

      days.push({
        date: format(date, 'dd MMM'),
        fullDate: format(date, 'yyyy-MM-dd'),
        count: count || 0,
      });
    }
    return days;
  },

  async getServiceBreakdown(dateFrom, dateTo) {
    let query = supabase
      .from('customers')
      .select('service_type')
      .eq('is_deleted', false);

    if (dateFrom) query = query.gte('created_at', dateFrom);
    if (dateTo) query = query.lte('created_at', dateTo);

    const { data, error } = await query;
    if (error) throw error;

    const breakdown = {};
    (data || []).forEach((row) => {
      breakdown[row.service_type] = (breakdown[row.service_type] || 0) + 1;
    });

    return Object.entries(breakdown).map(([name, value]) => ({
      name,
      value,
    }));
  },

  async getDailyReport(date) {
    const dayStart = startOfDay(date).toISOString();
    const dayEnd = endOfDay(date).toISOString();

    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('is_deleted', false)
      .gte('created_at', dayStart)
      .lte('created_at', dayEnd)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getMonthlyReport(year, month) {
    const monthStart = startOfMonth(new Date(year, month)).toISOString();
    const monthEnd = endOfMonth(new Date(year, month)).toISOString();

    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('is_deleted', false)
      .gte('created_at', monthStart)
      .lte('created_at', monthEnd)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },
};
