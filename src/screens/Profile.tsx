export default function Profile() {
  return (
    <main className="pt-24 px-6 max-w-4xl mx-auto pb-32">
      <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">我的账户</h1>
      <p className="text-on-surface-variant mt-2">管理您的个人资料和偏好设置。</p>
      
      <div className="mt-8 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-surface-container">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHjrhJ8YhlCzM7ybMeNf6aQcstgBKMChi88ohqMcOgTKM1OTfHupMC4oDtL37evcLnn5zoQieNFy4qBm8beRSmxmeanXrPm6xoHrRT08t3-KbgxdMMsWV0s4-IiczfOfaiDt5FcVS4pNEAkOSt_ctTJlPpSFWEhjbEQcfIh0KfbpkrbKWyrNwBPn2cm351D7PhhXsIr_n3LsE-deGKelfDdbZ_KvydCcoSnR3P2Sc6RaHOtDmEPIWr5mL3RLecMPprYsYhDpTHHLQ"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-on-surface">Alex Chen</h2>
            <p className="text-on-surface-variant">Senior Product Designer</p>
            <button className="mt-2 text-primary font-semibold text-sm">编辑资料</button>
          </div>
        </div>
      </div>
    </main>
  );
}
