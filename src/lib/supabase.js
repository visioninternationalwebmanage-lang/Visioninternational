import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  {
    auth: { persistSession: true, autoRefreshToken: true },
    global: { headers: { 'x-application-name': 'vision-international' } }
  }
)

/**
 * Upload a product image to Supabase Storage and return its public URL.
 * @param {File} file - The image file from an <input type="file" />
 * @returns {Promise<string>} Public URL of the uploaded image
 */
export async function uploadProductImage(file) {
  if (!file) throw new Error('No file provided')
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase()
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`
  const { data, error } = await supabase
    .storage
    .from('product-images')
    .upload(uniqueName, file, { cacheControl: '3600', upsert: false })
  if (error) throw error
  const { data: urlData } = supabase.storage.from('product-images').getPublicUrl(uniqueName)
  return urlData.publicUrl
}
