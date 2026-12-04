import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://nmxdoxlktwclzimvfuqg.supabase.co",
  "sb_publishable_taNcbxOn0SuouH06UIKR6g_SDS3ROAA",
);

const BUCKET = "designer-images";

export async function uploadImage(file) {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${crypto.randomUUID()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, file);
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

  const { data: row, error } = await supabase
    .from("images")
    .insert({ name: file.name, path, url: data.publicUrl })
    .select()
    .single();
  if (error) throw error;

  return row;
}

export async function getImages() {
  const { data, error } = await supabase
    .from("images")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}

export async function deleteImage(image) {
  const { error: storageError } = await supabase.storage
    .from(BUCKET)
    .remove([image.path]);
  if (storageError) throw storageError;

  const { error } = await supabase.from("images").delete().eq("id", image.id);
  if (error) throw error;
}
