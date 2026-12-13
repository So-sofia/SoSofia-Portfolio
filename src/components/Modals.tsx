import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Mail, Plus, Printer, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_PROFILE_DATA, ProfileData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose, profile }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="bg-white border-[3px] border-[#0B0B0B] rounded-[24px] brutal-shadow-lg w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b-[2px] border-[#0B0B0B] bg-[#F7C644] flex items-center justify-between gap-4">
          <div>
            <h2 id="resume-modal-title" className="text-xl font-extrabold text-[#0B0B0B]">
              {profile.name} · 完整个人简历
            </h2>
            <p className="text-xs font-bold text-[#0B0B0B]/80">
              {profile.roleTitle} · {profile.city}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[#0B0B0B] text-white font-bold text-xs px-3.5 py-2 rounded-lg hover:bg-[#4072F4] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>打印 / 导出 PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭简历弹窗"
              className="w-9 h-9 rounded-lg bg-white border-2 border-[#0B0B0B] flex items-center justify-center hover:bg-[#F2F2EF] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-[#0B0B0B]">
          {/* Summary */}
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#3F3F46] font-medium">
              <span>邮箱：{profile.email}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.phoneOrWechat}</span>
              <span aria-hidden="true">·</span>
              <span>城市：{profile.city}</span>
            </div>
            <p className="mt-3 text-[15px] text-[#3F3F46] leading-relaxed">
              {profile.heroBio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-base font-extrabold border-b-2 border-[#0B0B0B] pb-2 mb-4">
              教育背景
            </h3>
            <div className="space-y-3">
              {profile.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <p className="font-bold text-[15px]">{edu.school}</p>
                    <p className="text-sm text-[#52525B]">{edu.degree}</p>
                  </div>
                  <span className="text-sm font-mono font-bold text-[#52525B] tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-base font-extrabold border-b-2 border-[#0B0B0B] pb-2 mb-4">
              核心技能栈
            </h3>
            <p className="text-sm text-[#3F3F46] leading-relaxed">
              {profile.skills.join(' · ')}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-base font-extrabold border-b-2 border-[#0B0B0B] pb-2 mb-4">
              工作经历与关联官网公告
            </h3>
            <div className="space-y-6">
              {profile.experiences.map((exp) => (
                <div key={exp.id} className="pb-5 border-b border-[#E4E4E7] last:border-b-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-extrabold text-base">
                      {exp.role} — {exp.company}
                    </h4>
                    <span className="text-xs font-mono font-bold text-[#52525B] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed">{exp.summary}</p>
                  <div className="mt-3 space-y-1.5">
                    {exp.announcements.map((ann) => (
                      <a
                        key={ann.id}
                        href={ann.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4072F4] hover:underline mr-4"
                      >
                        <span>{ann.label}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Accounts */}
          <div>
            <h3 className="text-base font-extrabold border-b-2 border-[#0B0B0B] pb-2 mb-4">
              个人自媒体主页
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {profile.socialChannels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F2F2EF] border border-[#0B0B0B]/15 hover:border-[#0B0B0B] text-sm font-bold"
                >
                  <span>
                    {ch.name}（{ch.handle}）
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  email: string;
  wechat: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose, email, wechat }) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('产品设计与全栈合作');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    setName('');
    setSenderEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="bg-white border-[3px] border-[#0B0B0B] rounded-[24px] brutal-shadow-lg w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b-[2px] border-[#0B0B0B] bg-[#4072F4] text-white flex items-center justify-between">
          <h2 id="contact-modal-title" className="text-lg font-extrabold">
            联系我 / 预约沟通
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="关闭联系弹窗"
            className="w-9 h-9 rounded-lg bg-white text-[#0B0B0B] border-2 border-[#0B0B0B] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {sent ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F7C644] border-2 border-[#0B0B0B] flex items-center justify-center">
                <Check className="w-7 h-7 text-[#0B0B0B]" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B0B0B]">留言已记录</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                感谢 {name}！你也可以直接发送邮件至{' '}
                <a href={`mailto:${email}`} className="font-bold text-[#4072F4] underline">
                  {email}
                </a>{' '}
                或添加 {wechat}。
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="bg-[#0B0B0B] text-white font-bold text-sm px-6 py-3 rounded-xl cursor-pointer"
              >
                返回网站
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-xs font-medium text-[#52525B] bg-[#F2F2EF] px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2">
                <span>直达邮箱：{email}</span>
                <span>{wechat}</span>
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold mb-1.5">
                  你的称呼
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例如：张先生 / 产品团队"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0B0B0B] text-sm focus:outline-none focus:border-[#4072F4]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold mb-1.5">
                  联系邮箱
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0B0B0B] text-sm focus:outline-none focus:border-[#4072F4]"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-bold mb-1.5">
                  合作或交流方向
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0B0B0B] text-sm bg-white focus:outline-none focus:border-[#4072F4]"
                >
                  <option value="产品设计与全栈合作">产品设计与全栈合作</option>
                  <option value="全职 / 顾问机会沟通">全职 / 顾问机会沟通</option>
                  <option value="自媒体内容联名共创">自媒体内容联名共创</option>
                  <option value="其他交流">其他交流</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-bold mb-1.5">
                  简要说明
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="请简述项目背景、预期周期或沟通事项..."
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#0B0B0B] text-sm focus:outline-none focus:border-[#4072F4]"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(topic)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4072F4] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>调用本地邮件客户端</span>
                </a>

                <button
                  type="submit"
                  className="bg-[#0B0B0B] text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#4072F4] transition-colors cursor-pointer"
                >
                  发送消息
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProfileEditorModalProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export const ProfileEditorModal: React.FC<ProfileEditorModalProps> = ({
  open,
  onClose,
  profile,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<ProfileData>(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile, open]);

  if (!open) return null;

  const updateSocialUrl = (id: string, url: string) => {
    setDraft((prev) => ({
      ...prev,
      socialChannels: prev.socialChannels.map((ch) => (ch.id === id ? { ...ch, url } : ch)),
    }));
  };

  const addAnnouncement = (expId: string) => {
    setDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId
          ? {
              ...exp,
              announcements: [
                ...exp.announcements,
                {
                  id: `ann-${Date.now()}`,
                  label: '新增官方公告链接',
                  source: 'example.com',
                  date: '2026',
                  url: 'https://react.dev/blog',
                },
              ],
            }
          : exp
      ),
    }));
  };

  const updateAnnouncement = (
    expId: string,
    annId: string,
    field: 'label' | 'url' | 'source' | 'date',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId
          ? {
              ...exp,
              announcements: exp.announcements.map((a) =>
                a.id === annId ? { ...a, [field]: value } : a
              ),
            }
          : exp
      ),
    }));
  };

  const removeAnnouncement = (expId: string, annId: string) => {
    setDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId
          ? {
              ...exp,
              announcements: exp.announcements.filter((a) => a.id !== annId),
            }
          : exp
      ),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
    >
      <div
        className="bg-white border-[3px] border-[#0B0B0B] rounded-[24px] brutal-shadow-lg w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b-[2px] border-[#0B0B0B] bg-[#F66C78] text-white flex items-center justify-between">
          <div>
            <h2 id="editor-modal-title" className="text-lg font-extrabold">
              自定义个人资料、公告链接与自媒体主页
            </h2>
            <p className="text-xs text-white/90">
              修改后自动保存至浏览器本地存储，可随时一键重置为默认模板。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭编辑弹窗"
            className="w-9 h-9 rounded-lg bg-white text-[#0B0B0B] border-2 border-[#0B0B0B] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6 text-[#0B0B0B]">
          {/* Basic Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">姓名 / 昵称</label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">品牌标识 (Brand)</label>
              <input
                type="text"
                value={draft.brandTitle}
                onChange={(e) => setDraft({ ...draft, brandTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">职业头衔</label>
              <input
                type="text"
                value={draft.roleTitle}
                onChange={(e) => setDraft({ ...draft, roleTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">所在城市</label>
              <input
                type="text"
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">联系邮箱</label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">微信 / 联系方式</label>
              <input
                type="text"
                value={draft.phoneOrWechat}
                onChange={(e) => setDraft({ ...draft, phoneOrWechat: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">个人照片 URL</label>
            <input
              type="text"
              value={draft.avatarUrl}
              onChange={(e) => setDraft({ ...draft, avatarUrl: e.target.value })}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">个人简介</label>
            <textarea
              rows={2}
              value={draft.heroBio}
              onChange={(e) => setDraft({ ...draft, heroBio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-sm"
            />
          </div>

          {/* Social Channel Links */}
          <div>
            <h3 className="text-sm font-extrabold mb-3">自媒体账号主页 URL</h3>
            <div className="space-y-2.5">
              {draft.socialChannels.map((ch) => (
                <div key={ch.id} className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="w-36 text-xs font-bold shrink-0">{ch.name}</span>
                  <input
                    type="url"
                    value={ch.url}
                    onChange={(e) => updateSocialUrl(ch.id, e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border-2 border-[#0B0B0B] text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Experience Announcement Links */}
          <div>
            <h3 className="text-sm font-extrabold mb-3">过往经验项目 · 真实官网公告链接</h3>
            <div className="space-y-4">
              {draft.experiences.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-[#F2F2EF] border border-[#0B0B0B]/20 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{exp.company} · {exp.role}</span>
                    <button
                      type="button"
                      onClick={() => addAnnouncement(exp.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold bg-white border border-[#0B0B0B] px-2.5 py-1 rounded-lg cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>添加公告</span>
                    </button>
                  </div>
                  {exp.announcements.map((ann) => (
                    <div key={ann.id} className="grid sm:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={ann.label}
                        onChange={(e) => updateAnnouncement(exp.id, ann.id, 'label', e.target.value)}
                        placeholder="公告标题"
                        className="sm:col-span-5 px-2.5 py-1.5 rounded-lg border border-[#0B0B0B] bg-white text-xs"
                      />
                      <input
                        type="url"
                        value={ann.url}
                        onChange={(e) => updateAnnouncement(exp.id, ann.id, 'url', e.target.value)}
                        placeholder="https://..."
                        className="sm:col-span-6 px-2.5 py-1.5 rounded-lg border border-[#0B0B0B] bg-white text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => removeAnnouncement(exp.id, ann.id)}
                        aria-label="删除公告"
                        className="sm:col-span-1 w-8 h-8 rounded-lg bg-white border border-[#0B0B0B] flex items-center justify-center text-[#F66C78] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onReset();
                setDraft(DEFAULT_PROFILE_DATA);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#52525B] hover:text-[#0B0B0B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>恢复默认示例内容</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border-2 border-[#0B0B0B] text-sm font-bold cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#0B0B0B] text-white text-sm font-bold hover:bg-[#4072F4] cursor-pointer"
              >
                保存并应用
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
