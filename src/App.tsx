import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { authenticate, type UserRole } from './auth'
import './App.css'

type UserRecord = {
  id: number
  name: string
  email: string
  role: UserRole
  status: 'active' | 'pending'
}

type CameraRecord = {
  name: string
  site: string
  location: string
  status: 'online' | 'offline'
  lastSeen: string
}

type SiteRecord = {
  name: string
  address: string
  cameras: number
  status: 'active' | 'maintenance'
}

type ModelRecord = {
  id: number
  name: string
  size: number
}

type IconName = 'grid' | 'users' | 'camera' | 'map' | 'bell' | 'search' | 'plus' | 'edit' | 'trash' | 'close' | 'logout' | 'chevron' | 'shield' | 'activity' | 'menu' | 'upload'

const iconShapes: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  camera: <><path d="M14 5h-4l-2 2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-2Z" /><circle cx="12" cy="13" r="3" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15m6-12v15" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  plus: <><path d="M12 5v14m-7-7h14" /></>,
  edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" /></>,
  trash: <><path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  activity: <><path d="M3 12h4l3-9 4 18 3-9h4" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2" /></>,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{iconShapes[name]}</svg>
}

const initialUsers: UserRecord[] = [
  { id: 1, name: 'Buket Demir', email: 'admin@rosatvision.com', role: 'admin', status: 'active' },
  { id: 2, name: 'Ahmet Yılmaz', email: 'operator@rosatvision.com', role: 'operator', status: 'active' },
  { id: 3, name: 'Ayşe Kaya', email: 'viewer@rosatvision.com', role: 'viewer', status: 'active' },
  { id: 4, name: 'Mehmet Arslan', email: 'mehmet@rosatvision.com', role: 'operator', status: 'pending' },
]

const cameras: CameraRecord[] = [
  { name: 'Kuzey Giriş', site: 'Merkez Kampüs', location: 'Ana giriş kapısı', status: 'online', lastSeen: 'Canlı' },
  { name: 'Otopark A-02', site: 'Merkez Kampüs', location: 'A Blok otoparkı', status: 'online', lastSeen: 'Canlı' },
  { name: 'Depo Çevre-01', site: 'Organize Sanayi', location: 'Kuzey çevre duvarı', status: 'offline', lastSeen: '12 dk önce' },
  { name: 'Üretim Holü', site: 'Organize Sanayi', location: 'Üretim alanı, hol 2', status: 'online', lastSeen: 'Canlı' },
  { name: 'Doğu Koridoru', site: 'Merkez Kampüs', location: 'B Blok, 1. kat', status: 'online', lastSeen: 'Canlı' },
]

const sites: SiteRecord[] = [
  { name: 'Merkez Kampüs', address: 'Atatürk Üniversitesi, Erzurum', cameras: 18, status: 'active' },
  { name: 'Organize Sanayi', address: 'Yakutiye, Erzurum', cameras: 12, status: 'active' },
  { name: 'Teknoloji Merkezi', address: 'Palandöken, Erzurum', cameras: 8, status: 'maintenance' },
]

const roleLabels: Record<UserRole, string> = { admin: 'Yönetici', operator: 'Operatör', viewer: 'Kullanıcı' }
const routeRoles: Record<string, UserRole> = { '/panels/admin': 'admin', '/panels/operator': 'operator', '/panels/viewer': 'viewer' }
const roleRoutes: Record<UserRole, string> = { admin: '/panels/admin', operator: '/panels/operator', viewer: '/panels/viewer' }
function getAppPath() {
  const basePath = import.meta.env.BASE_URL
  const pathname = window.location.pathname
  return basePath !== '/' && pathname.startsWith(basePath)
    ? `/${pathname.slice(basePath.length)}`
    : pathname
}

function App() {
  const [pathname, setPathname] = useState(getAppPath)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotMessage, setForgotMessage] = useState('')
  const [signedInEmail, setSignedInEmail] = useState('')
  const [users, setUsers] = useState(initialUsers)
  const [models, setModels] = useState<ModelRecord[]>([])
  const [selectedModel, setSelectedModel] = useState<File | null>(null)
  const [page, setPage] = useState('home')
  const [search, setSearch] = useState('')
  const [userModalOpen, setUserModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null)
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'viewer' as UserRole })
  const [userFeedback, setUserFeedback] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const syncPathname = () => setPathname(getAppPath())
    window.addEventListener('popstate', syncPathname)
    return () => window.removeEventListener('popstate', syncPathname)
  }, [])

  function navigate(path: string) {
    const basePath = import.meta.env.BASE_URL
    const destination = `${basePath}${path.replace(/^\//, '')}`
    window.history.pushState({}, '', destination)
    setPathname(path)
    setPage('home')
  }

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoginError('')
    const user = authenticate(email.trim(), password)
    if (!user) {
      setLoginError('E-posta veya şifre hatalı.')
      return
    }
    setSignedInEmail(user.email)
    navigate(roleRoutes[user.role])
  }

  function handleForgotPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setForgotMessage('Şifre sıfırlama servisi henüz bağlı değil.')
  }

  function openUserForm(user?: UserRecord) {
    setEditingUser(user ?? null)
    setUserForm(user ? { name: user.name, email: user.email, role: user.role } : { name: '', email: '', role: 'viewer' })
    setUserFeedback('')
    setUserModalOpen(true)
  }

  function saveUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedEmail = userForm.email.trim().toLowerCase()
    const duplicate = users.some((user) => user.email.toLowerCase() === normalizedEmail && user.id !== editingUser?.id)
    if (duplicate) {
      setUserFeedback('Bu e-posta adresi zaten kayıtlı.')
      return
    }

    if (editingUser) {
      setUsers((current) => current.map((user) => user.id === editingUser.id
        ? { ...user, name: userForm.name.trim(), email: normalizedEmail, role: userForm.role }
        : user))
    } else {
      setUsers((current) => [...current, {
        id: Math.max(0, ...current.map((user) => user.id)) + 1,
        name: userForm.name.trim(),
        email: normalizedEmail,
        role: userForm.role,
        status: 'active',
      }])
    }
    setUserModalOpen(false)
  }

  function deleteUser(user: UserRecord) {
    if (user.email.toLowerCase() === signedInEmail.toLowerCase()) {
      setUserFeedback('Oturum açtığınız hesabı silemezsiniz.')
      return
    }
    if (window.confirm(`${user.name} adlı kullanıcıyı silmek istediğinize emin misiniz?`)) {
      setUsers((current) => current.filter((entry) => entry.id !== user.id))
      setUserFeedback('Kullanıcı silindi.')
    }
  }

  function addModel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedModel) return

    setModels((current) => [...current, {
      id: Math.max(0, ...current.map((model) => model.id)) + 1,
      name: selectedModel.name,
      size: selectedModel.size,
    }])
    event.currentTarget.reset()
    setSelectedModel(null)
  }

  const activeRole = routeRoles[pathname]
  const currentUser = users.find((user) => user.email.toLowerCase() === signedInEmail.toLowerCase())
  const isAdmin = activeRole === 'admin'
  const filteredUsers = useMemo(() => users.filter((user) =>
    `${user.name} ${user.email} ${roleLabels[user.role]}`.toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr'))), [users, search])
  const filteredCameras = useMemo(() => cameras.filter((camera) =>
    `${camera.name} ${camera.site} ${camera.location}`.toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr'))), [search])
  const filteredSites = useMemo(() => sites.filter((site) =>
    `${site.name} ${site.address}`.toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr'))), [search])

  if (!activeRole) {
    return (
      <main className="login-shell">
        <div className="login-orbit orbit-a" aria-hidden="true" />
        <div className="login-orbit orbit-b" aria-hidden="true" />
        <div className="login-grid" aria-hidden="true" />
        <section className="auth-card" aria-label="Rosat Vision giriş">
          <div className="brand-mark" aria-hidden="true"><Icon name="activity" size={27} /></div>
          <header className="card-heading">
            <p className="eyebrow">ROSAT VISION · GÜVENLİ ERİŞİM</p>
            <h1>Tekrar hoş geldiniz</h1>
            <p className="login-subtitle">Güvenlik operasyonlarınızı yönetmek için giriş yapın.</p>
          </header>
          <form className="login-form" onSubmit={handleLogin}>
            <label className="field-label" htmlFor="email">E-posta adresi</label>
            <div className="input-wrap"><input autoComplete="username" id="email" name="email" onChange={(event) => setEmail(event.target.value)} placeholder="ornek@rosatvision.com" required type="email" value={email} /></div>
            <div className="password-heading"><label className="field-label" htmlFor="password">Şifre</label></div>
            <div className="input-wrap">
              <input autoComplete="current-password" id="password" minLength={8} name="password" onChange={(event) => setPassword(event.target.value)} placeholder="Şifrenizi girin" required type={showPassword ? 'text' : 'password'} value={password} />
              <button aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'} className="visibility-button" onClick={() => setShowPassword((visible) => !visible)} type="button">{showPassword ? 'Gizle' : 'Göster'}</button>
            </div>
            {loginError && <p className="form-message error-message" role="alert">{loginError}</p>}
            <button className="submit-button" type="submit"><span>Giriş yap</span><span aria-hidden="true">→</span></button>
            <div className="forgot-link-row"><button className="text-button" onClick={() => { setForgotMessage(''); setForgotOpen(true) }} type="button">Şifremi unuttum</button></div>
          </form>
          <p className="login-footnote"><Icon name="shield" size={15} /> Bağlantınız güvenli ve şifrelidir</p>
        </section>
        {forgotOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setForgotOpen(false) }}>
          <section aria-labelledby="forgot-title" aria-modal="true" className="dialog-card" role="dialog">
            <button aria-label="Kapat" className="modal-close" onClick={() => setForgotOpen(false)} type="button"><Icon name="close" /></button>
            <p className="eyebrow">HESAP ERİŞİMİ</p><h2 id="forgot-title">Şifremi unuttum</h2>
            <form className="login-form" onSubmit={handleForgotPassword}>
              <label className="field-label" htmlFor="reset-email">E-posta adresi</label>
              <div className="input-wrap"><input autoComplete="email" id="reset-email" onChange={() => setForgotMessage('')} placeholder="ornek@rosatvision.com" required type="email" /></div>
              {forgotMessage && <p className="form-message" role="status">{forgotMessage}</p>}
              <button className="submit-button" type="submit"><span>Devam et</span><span aria-hidden="true">→</span></button>
            </form>
          </section>
        </div>}
      </main>
    )
  }

  const navItems: { id: string; label: string; icon: IconName }[] = [
    { id: 'home', label: 'Ana Sayfa', icon: 'grid' },
    { id: 'cameras', label: 'Kameralar', icon: 'camera' },
    { id: 'sites', label: 'Sahalar', icon: 'map' },
    ...(isAdmin ? [
      { id: 'users', label: 'Kullanıcı Ekleme', icon: 'users' as const },
      { id: 'models', label: 'Model Ekleme', icon: 'upload' as const },
    ] : []),
  ]
  const roleHeading = isAdmin ? 'Yönetici Paneli' : activeRole === 'operator' ? 'Operatör Paneli' : 'Kullanıcı Paneli'
  const displayName = currentUser?.name ?? (signedInEmail ? signedInEmail.split('@')[0] : roleLabels[activeRole])
  const pageTitle = navItems.find((item) => item.id === page)?.label ?? 'Ana Sayfa'

  return (
    <main className="dashboard-shell">
      {mobileNavOpen && <button aria-label="Menüyü kapat" className="mobile-nav-scrim" onClick={() => setMobileNavOpen(false)} />}
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setPage('home'); setSearch('') }}>
          <span className="brand-symbol"><Icon name="activity" size={22} /></span>
          <span className="brand-copy"><strong>ROSAT<span>VISION</span></strong><small>GÜVENLİK PLATFORMU</small></span>
        </a>
        <nav aria-label="Ana menü" className="side-nav">
          {navItems.map((item) => <button aria-current={page === item.id ? 'page' : undefined} className={`nav-link ${page === item.id ? 'nav-active' : ''}`} key={item.id} onClick={() => { setPage(item.id); setSearch(''); setUserFeedback(''); setMobileNavOpen(false) }} type="button"><Icon name={item.icon} size={19} /><span>{item.label}</span></button>)}
        </nav>
        <div className="sidebar-bottom">
          <button className="logout-link" onClick={() => { setPassword(''); setSignedInEmail(''); navigate('/') }} type="button"><Icon name="logout" size={18} /><span>Çıkış</span></button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button aria-label="Menüyü aç" className="mobile-menu" onClick={() => setMobileNavOpen(true)} type="button"><Icon name="menu" /></button><div className="breadcrumb"><span>{roleHeading}</span><Icon name="chevron" size={14} /><strong>{pageTitle}</strong></div></div>
          <div className="profile"><span className="avatar">{displayName.split(' ').map((part) => part[0]).slice(0, 2).join('').toLocaleUpperCase('tr')}</span><span className="profile-copy"><strong>{displayName}</strong><small>{roleLabels[activeRole]}</small></span></div>
        </header>

        <div className="content-area">
          <div className="page-heading">
            <div><p className="page-overline">{roleHeading.toLocaleUpperCase('tr')}</p><h1>{pageTitle}</h1><p className="page-subtitle">{page === 'home' ? 'Yönetmek istediğiniz bölümü sol menüden seçin.' : page === 'users' ? 'Kullanıcıları ekleyin, bilgilerini düzenleyin ve rollerini yönetin.' : page === 'cameras' ? 'Kayıtlı kameraları ve bağlantı durumlarını görüntüleyin.' : page === 'sites' ? 'Kayıtlı sahaları ve kamera sayılarını görüntüleyin.' : 'Model dosyalarını ekleyin.'}</p></div>
            {page === 'users' && isAdmin && <button className="primary-button" onClick={() => openUserForm()} type="button"><Icon name="plus" size={18} /> Kullanıcı ekle</button>}
          </div>

          {(page === 'users' || page === 'cameras' || page === 'sites') && <section aria-label={pageTitle} className="panel-card list-panel">
            <div className="list-toolbar">
              <span>{page === 'users' ? `${filteredUsers.length} kullanıcı` : page === 'cameras' ? `${filteredCameras.length} kamera` : `${filteredSites.length} saha`}</span>
              <label className="search-field"><Icon name="search" size={18} /><input aria-label="Listede ara" onChange={(event) => setSearch(event.target.value)} placeholder={page === 'users' ? 'Kullanıcı ara...' : page === 'cameras' ? 'Kamera veya saha ara...' : 'Saha ara...'} value={search} /></label>
            </div>
            {userFeedback && page === 'users' && <p className="inline-feedback" role="status">{userFeedback}</p>}
            <div className="entity-list">
              {page === 'users' && isAdmin && filteredUsers.map((user) => <article className="entity-row user-row" key={user.id}>
                <span className="avatar">{user.name.split(' ').map((part) => part[0]).slice(0, 2).join('').toLocaleUpperCase('tr')}</span>
                <span className="entity-primary"><strong>{user.name}</strong><small>{user.email}</small></span>
                <span className={`role-badge role-${user.role}`}>{user.role === 'admin' && <Icon name="shield" size={13} />}{roleLabels[user.role]}</span>
                <span className={`status-pill ${user.status === 'active' ? 'active-pill' : 'pending-pill'}`}><i />{user.status === 'active' ? 'Aktif' : 'Davet bekliyor'}</span>
                <span className="row-actions">
                  <button aria-label={`${user.name} kullanıcısını düzenle`} className="row-action" onClick={() => openUserForm(user)} title="Düzenle" type="button"><Icon name="edit" size={17} /></button>
                  <button aria-label={`${user.name} kullanıcısını sil`} className="row-action delete-action" onClick={() => deleteUser(user)} title="Sil" type="button"><Icon name="trash" size={17} /></button>
                </span>
              </article>)}
              {page === 'cameras' && filteredCameras.map((camera) => <article className="entity-row camera-row" key={camera.name}>
                <span className={`camera-row-icon ${camera.status === 'online' ? '' : 'camera-offline'}`}><Icon name="camera" size={18} /></span>
                <span className="entity-primary"><strong>{camera.name}</strong><small>{camera.site} · {camera.location}</small></span>
                <span className={`status-pill ${camera.status === 'online' ? 'active-pill' : 'offline-pill'}`}><i />{camera.status === 'online' ? 'Çevrimiçi' : 'Çevrimdışı'}</span>
                <span className="entity-secondary">{camera.lastSeen}</span>
              </article>)}
              {page === 'sites' && filteredSites.map((site, index) => <article className="entity-row site-row" key={site.name}>
                <span className={`site-card-icon site-icon-${index}`}><Icon name="map" size={19} /></span>
                <span className="entity-primary"><strong>{site.name}</strong><small>{site.address}</small></span>
                <span className="entity-secondary">{site.cameras} kamera</span>
                <span className={`status-pill ${site.status === 'active' ? 'active-pill' : 'maintenance-pill'}`}><i />{site.status === 'active' ? 'Aktif' : 'Bakımda'}</span>
              </article>)}
              {((page === 'users' && filteredUsers.length === 0) || (page === 'cameras' && filteredCameras.length === 0) || (page === 'sites' && filteredSites.length === 0)) && <p className="empty-state">Aramanızla eşleşen kayıt bulunamadı.</p>}
            </div>
          </section>}

          {page === 'models' && isAdmin && <section aria-label="Model ekleme" className="panel-card model-panel">
            <form className="model-form" onSubmit={addModel}>
              <label className="field-label" htmlFor="model-file">Model dosyası</label>
              <input className="form-input" id="model-file" onChange={(event) => setSelectedModel(event.target.files?.[0] ?? null)} required type="file" />
              <button className="primary-button" disabled={!selectedModel} type="submit"><Icon name="plus" size={18} /> Model ekle</button>
            </form>
            {models.length > 0 && <div aria-label="Eklenen modeller" className="model-list">
              {models.map((model) => <div className="model-row" key={model.id}>
                <Icon name="upload" size={18} />
                <strong>{model.name}</strong>
                <span>{(model.size / (1024 * 1024)).toFixed(2)} MB</span>
              </div>)}
            </div>}
          </section>}
        </div>
      </section>

      {userModalOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setUserModalOpen(false) }}>
        <section aria-labelledby="user-modal-title" aria-modal="true" className="dialog-card user-dialog" role="dialog">
          <button aria-label="Kapat" className="modal-close" onClick={() => setUserModalOpen(false)} type="button"><Icon name="close" /></button>
          <p className="eyebrow">KULLANICI YÖNETİMİ</p><h2 id="user-modal-title">{editingUser ? 'Kullanıcıyı düzenle' : 'Yeni kullanıcı ekle'}</h2><p className="dialog-description">Kullanıcı bilgilerini ve erişim rolünü belirleyin.</p>
          <form className="user-form" onSubmit={saveUser}>
            <label className="field-label" htmlFor="user-name">Ad soyad</label><input className="form-input" autoComplete="name" id="user-name" onChange={(event) => setUserForm({ ...userForm, name: event.target.value })} placeholder="Örn. Deniz Yılmaz" required value={userForm.name} />
            <label className="field-label" htmlFor="user-email">E-posta adresi</label><input className="form-input" autoComplete="email" id="user-email" onChange={(event) => setUserForm({ ...userForm, email: event.target.value })} placeholder="ornek@rosatvision.com" required type="email" value={userForm.email} />
            <label className="field-label" htmlFor="user-role">Kullanıcı rolü</label><select className="form-input" id="user-role" onChange={(event) => setUserForm({ ...userForm, role: event.target.value as UserRole })} value={userForm.role}><option value="admin">Yönetici — tüm ayarlara erişim</option><option value="operator">Operatör — kamera ve saha yönetimi</option><option value="viewer">Kullanıcı — görüntüleme erişimi</option></select>
            {userFeedback && <p className="form-message error-message" role="alert">{userFeedback}</p>}
            <div className="dialog-actions"><button className="secondary-button" onClick={() => setUserModalOpen(false)} type="button">Vazgeç</button><button className="primary-button" type="submit">{editingUser ? 'Değişiklikleri kaydet' : 'Kullanıcı ekle'}</button></div>
          </form>
        </section>
      </div>}
    </main>
  )
}

export default App
