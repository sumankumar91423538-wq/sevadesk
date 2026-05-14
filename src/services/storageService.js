import { supabase } from '../supabase/client';
import { SIGNED_URL_EXPIRY } from '../utils/constants';

export const storageService = {
  async uploadDocument(file, customerId) {
    const fileExt = file.name.split('.').pop();
    const filePath = `documents/${customerId}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('customer-documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  },

  async uploadPhoto(file, customerId) {
    const fileExt = file.name.split('.').pop();
    const filePath = `photos/${customerId}/${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('profile-photos')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) throw error;
    return data.path;
  },

  async getSignedUrl(bucket, path) {
    if (!path) return null;
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, SIGNED_URL_EXPIRY);

    if (error) throw error;
    return data.signedUrl;
  },

  async getDocumentUrl(path) {
    return this.getSignedUrl('customer-documents', path);
  },

  async getPhotoUrl(path) {
    return this.getSignedUrl('profile-photos', path);
  },

  async deleteFile(bucket, path) {
    if (!path) return;
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);
    if (error) throw error;
  },
};
