import { supabase } from '../lib/supabase';

async function addInternalClient() {
    console.log('Mencari klien internal...');
    const { data: existingClient, error: findError } = await supabase
        .from('clients')
        .select('id')
        .eq('id', 'INTERNAL_CLIENT_ID')
        .single();

    if (findError && findError.code !== 'PGRST116') { // PGRST116 = 'single row not found'
        console.error('Gagal mencari klien internal:', findError);
        return;
    }

    if (existingClient) {
        console.log('Klien internal sudah ada.');
        return;
    }

    console.log('Klien internal tidak ditemukan, mencoba membuat...');
    const { error: insertError } = await supabase.from('clients').insert([
        {
            id: 'INTERNAL_CLIENT_ID',
            name: 'Acara Internal',
            email: 'internal@vena.co',
            phone: '000',
            status: 'Aktif',
            since: new Date().toISOString(),
            last_contact: new Date().toISOString(),
        },
    ]);

    if (insertError) {
        console.error('Gagal membuat klien internal:', insertError);
    } else {
        console.log('Klien internal berhasil dibuat dengan ID: INTERNAL_CLIENT_ID');
    }
}

addInternalClient();
