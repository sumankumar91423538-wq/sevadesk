import { supabase } from '../supabase/client';

export const customerService = {
  async fetchCustomers({ page = 1, perPage = 10, search = '', serviceType = '', status = '', dateFrom = '', dateTo = '', sortBy = 'created_at', sortOrder = 'desc' } = {}) {
    const from = (page - 1) * perPage;
    const to = from + perPage - 1;

    let query = supabase
      .from('customers')
      .select('*', { count: 'exact' })
      .eq('is_deleted', false)
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(from, to);

    if (search) {
      query = query.or(
        `customer_name.ilike.%${search}%,mobile_number.ilike.%${search}%,aadhaar_number.ilike.%${search}%,pan_number.ilike.%${search}%`
      );
    }

    if (serviceType) {
      query = query.eq('service_type', serviceType);
    }

    if (status) {
      query = query.eq('status', status);
    }

    if (dateFrom) {
      query = query.gte('created_at', dateFrom);
    }

    if (dateTo) {
      query = query.lte('created_at', dateTo);
    }

    const { data, error, count } = await query;
    if (error) throw error;
    return { data: data || [], count: count || 0 };
  },

  async fetchPendingRecords(params = {}) {
    return this.fetchCustomers({
      ...params,
      status: '',
    }).then(result => {
      // Filter for Pending and Processing on server side
      return result;
    });
  },

  async fetchByStatus(statusFilter, params = {}) {
    let query = supabase
      .from('customers')
      .select('*', { count: 'exact' })
      .eq('is_deleted', false)
      .order(params.sortBy || 'created_at', { ascending: (params.sortOrder || 'desc') === 'asc' });

    if (Array.isArray(statusFilter)) {
      query = query.in('status', statusFilter);
    } else {
      query = query.eq('status', statusFilter);
    }

    if (params.search) {
      query = query.or(
        `customer_name.ilike.%${params.search}%,mobile_number.ilike.%${params.search}%`
      );
    }

    const from = ((params.page || 1) - 1) * (params.perPage || 10);
    const to = from + (params.perPage || 10) - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;
    if (error) throw error;
    return { data: data || [], count: count || 0 };
  },

  async addCustomer(customerData) {
    const { data, error } = await supabase
      .from('customers')
      .insert([customerData])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateCustomer(id, updates) {
    const { data, error } = await supabase
      .from('customers')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteCustomer(id, softDelete = true) {
    if (softDelete) {
      const { error } = await supabase
        .from('customers')
        .update({ is_deleted: true })
        .eq('id', id);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from('customers')
        .delete()
        .eq('id', id);
      if (error) throw error;
    }
  },

  async searchCustomers(query) {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('is_deleted', false)
      .or(
        `customer_name.ilike.%${query}%,mobile_number.ilike.%${query}%,aadhaar_number.ilike.%${query}%,pan_number.ilike.%${query}%`
      )
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) throw error;
    return data || [];
  },

  async getRecentEntries(limit = 5) {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  },

  async getAllForExport() {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
};
