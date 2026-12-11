// Public browser configuration for CARTIOON-ANUON.
// This publishable key is intended for browser use. Never place a service-role secret here.
(function(){
  if(!window.supabase?.createClient){console.error('Supabase SDK did not load.');return;}
  window.cartioonSupabase=window.supabase.createClient(
    'https://dbdsxqaipgggqlortupyu.supabase.co',
    'sb_publishable_tlaTrlLlKePC9_uvDdyY_Q_-iq8Tmcz'
  );
})();
