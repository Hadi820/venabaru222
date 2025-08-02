import { supabase } from '../lib/supabase';

async function addDefaultPackage() {
    console.log('Mencari paket default...');
    const { data: existingPackage, error: findError } = await supabase
        .from('packages')
        .select('id')
        .eq('id', 'TANPA_PAKET')
        .single();

    if (findError && findError.code !== 'PGRST116') { // PGRST116 = 'single row not found'
        console.error('Gagal mencari paket default:', findError);
        return;
    }

    if (existingPackage) {
        console.log('Paket default sudah ada.');
        return;
    }

    console.log('Paket default tidak ditemukan, mencoba membuat...');
    const { error: insertError } = await supabase.from('packages').insert([
        {
            id: 'TANPA_PAKET',
            name: 'Tanpa Paket',
            price: 0,
            description: 'Paket default untuk acara tanpa paket spesifik.',
        },
    ]);

    if (insertError) {
        console.error('Gagal membuat paket default:', insertError);
    } else {
        console.log('Paket default berhasil dibuat dengan ID: TANPA_PAKET');
    }
}

addDefaultPackage();
