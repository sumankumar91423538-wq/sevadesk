import { useState, useEffect, useCallback } from 'react';
import { customerService } from '../services/customerService';

export function useCustomers(initialParams = {}) {
  const [customers, setCustomers] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState({
    page: 1,
    perPage: 10,
    search: '',
    serviceType: '',
    status: '',
    dateFrom: '',
    dateTo: '',
    sortBy: 'created_at',
    sortOrder: 'desc',
    ...initialParams,
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, count } = await customerService.fetchCustomers(params);
      setCustomers(data);
      setTotalCount(count);
    } catch (err) {
      setError(err.message);
      setCustomers([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateParams = useCallback((newParams) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
      // Reset page to 1 when filters change
      page: newParams.page ?? 1,
    }));
  }, []);

  const setPage = useCallback((page) => {
    setParams((prev) => ({ ...prev, page }));
  }, []);

  const setPerPage = useCallback((perPage) => {
    setParams((prev) => ({ ...prev, perPage, page: 1 }));
  }, []);

  const setSort = useCallback((sortBy, sortOrder) => {
    setParams((prev) => ({ ...prev, sortBy, sortOrder }));
  }, []);

  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  const totalPages = Math.ceil(totalCount / params.perPage);

  return {
    customers,
    totalCount,
    totalPages,
    loading,
    error,
    params,
    updateParams,
    setPage,
    setPerPage,
    setSort,
    refresh,
  };
}
