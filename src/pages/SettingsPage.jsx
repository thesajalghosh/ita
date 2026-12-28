import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSettings } from '../contexts/SettingsContext'
import { useAuth } from '../contexts/AuthContext'
import { toast } from '../components/Toast'
import {
  ArrowLeft,
  Shield,
  Pencil,
  Trash2,
  Plus,
  LogOut,
  User,
  Monitor,
  Sun,
  Moon,
} from 'lucide-react'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { settings, updateSettings } = useSettings()
  const { user, signOut } = useAuth()
  const [saving, setSaving] = useState(false)

  const handleToggle = async (key, value) => {
    setSaving(true)
    const nextValue = value === undefined ? !settings[key] : value
    const { error } = await updateSettings({ [key]: nextValue })
    if (error) {
      toast('Failed to update setting', 'error')
    } else {
      toast('Setting updated', 'success')
    }
    setSaving(false)
  }

  const handleLogout = async () => {
    await signOut()
    toast('Logged out successfully', 'success')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100/50 safe-area-bottom pb-12">
      {/* Header */}
      <div className="app-header px-4 md:px-7 pb-3">
        <div className="app-header-inner flex items-center gap-2.5">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-xl bg-neutral-100 hover:bg-neutral-200/80 active:scale-95 transition-all flex items-center justify-center text-neutral-600"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-base font-bold text-neutral-900 tracking-tight">Settings</h1>
          <p className="text-xs text-neutral-500 font-medium">Preferences</p>
        </div>
        </div>
      </div>

      <div className="px-4 md:px-7 py-6 max-w-4xl mx-auto space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider px-0.5">
            Appearance
          </h2>
          <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-card p-3">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'system', label: 'Device', icon: Monitor },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ].map((option) => {
                const Icon = option.icon
                const active = (settings.theme_mode || 'system') === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleToggle('theme_mode', option.id)}
                    className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border text-xs font-bold ${
                      active
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        {/* User Card */}
        <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-700 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              <User className="w-5 h-5 text-neutral-200" />
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 text-sm">
                {user?.user_metadata?.full_name || 'Brick Kiln Admin'}
              </h3>
              <p className="text-xs text-neutral-500 font-medium">{user?.email || 'Logged in'}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-50 text-xs font-bold text-rose-700 transition-all active:scale-95"
          >
            <LogOut className="w-3 h-3" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Permissions */}
        <div className="space-y-1.5">
          <h2 className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider flex items-center gap-1 px-0.5">
            <Shield className="w-3 h-3" />
            <span>Permissions</span>
          </h2>

          <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-card divide-y divide-neutral-100 overflow-hidden">
            {/* Edit Toggle */}
            <div className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center">
                  <Pencil className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900">Allow Editing</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Edit past entries</p>
                </div>
              </div>

              <button
                onClick={() => handleToggle('allow_edit')}
                disabled={saving}
                className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                  settings.allow_edit ? 'bg-emerald-500' : 'bg-neutral-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    settings.allow_edit ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Delete Toggle */}
            <div className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center">
                  <Trash2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900">Allow Deletion</p>
                  <p className="text-[10px] text-neutral-400 font-medium">Remove entry records</p>
                </div>
              </div>

              <button
                onClick={() => handleToggle('allow_delete')}
                disabled={saving}
                className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                  settings.allow_delete ? 'bg-emerald-500' : 'bg-neutral-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    settings.allow_delete ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Add Column Button Toggle */}
            <div className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-600 flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900">Show Add Column Button</p>
                  <p className="text-[10px] text-neutral-400 font-medium">
                    Show column creation controls
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={Boolean(settings.show_add_column)}
                aria-label="Show Add Column Button"
                onClick={() => handleToggle('show_add_column')}
                disabled={saving}
                className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                  settings.show_add_column ? 'bg-emerald-500' : 'bg-neutral-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    settings.show_add_column ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
