// Public browser configuration for the CARTIOON-ANUON factory branch.
// This publishable key is designed for browser use; never add a secret/service-role key here.
(function(){
  if (!window.supabase?.createClient) {
    console.error('Supabase JS SDK did not load.');
    return;
  }
  window.cartioonSupabase = window.supabase.createClient(
    'https://dbdsxqaipgggqlortupyu.supabase.co',
    'sb_publishable_tlaTrlLlKePC9_uvDdyY_Q_-iq8Tmcz'
  );
})();
