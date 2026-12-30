import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { useText, useDate, Icon, Brand, Heading, Badge, Empty, Field, IndexSelect, Status, primary, secondary, textButton, panel, input, arrow, backArrow, link, go, types, specialties, years, isoDate, dayOffset, opportunities } from './App'
import type { Copy, IconName } from './App'
import { goalOptions, interestOptions } from './Journey'
import type { Resource, Skill, Stage, Track } from './Journey'

type State = 'draft' | 'published' | 'unpublished' | 'archived'
const states: Record<State, Copy> = { draft: ['مسودة', 'Draft'], published: ['منشورة', 'Published'], unpublished: ['غير منشورة', 'Unpublished'], archived: ['مؤرشفة', 'Archived'] }
type Item = { id: string; title: Copy; status: State; type: string; category: string; spec: string; year: string; provider: Copy; description: Copy; eligibility: Copy; deadline: string; url: string; created: string }
type CatalogKey = 'categories' | 'skills' | 'careers' | 'resources'
type RecordItem = { id: string; name: Copy; links?: string[]; url?: string }
const catalog: Record<CatalogKey, RecordItem[]> = {
  categories: [{ id: 'tech', name: ['التكنولوجيا الرقمية', 'Digital technology'] }, { id: 'industry', name: ['الصناعة والأتمتة', 'Industry & automation'] }, { id: 'electronics', name: ['الإلكترونيات', 'Electronics'] }],
  skills: [],
  careers: [{ id: 'web', name: ['مطوّر واجهات الويب', 'Front-end developer'], links: ['html'] }, { id: 'support', name: ['فني دعم الشبكات', 'Network support technician'], links: ['network'] }, { id: 'automation', name: ['فني أتمتة صناعية', 'Industrial automation technician'], links: ['automation'] }],
  resources: [],
}
const students: { id: string; name: Copy; school: Copy; email: string; spec: number; year: number; projects: Copy[]; certificates: Copy[] }[] = [
  { id: 'ats-001', name: ['نور أحمد', 'Nour Ahmed'], school: ['مدرسة التكنولوجيا التطبيقية', 'Applied Technology School'], email: 'nour@example.com', spec: 0, year: 1, projects: [['صفحة تعريفية متجاوبة', 'Responsive profile page']], certificates: [['ورشة أساسيات الشبكات', 'Networking fundamentals workshop']] },
  { id: 'ats-002', name: ['مريم حسن', 'Mariam Hassan'], school: ['مدرسة التكنولوجيا التطبيقية', 'Applied Technology School'], email: 'mariam@example.com', spec: 1, year: 2, projects: [['نموذج نظام تحكم', 'Control system model']], certificates: [] },
  { id: 'ats-003', name: ['عمر محمود', 'Omar Mahmoud'], school: ['مدرسة التكنولوجيا التطبيقية', 'Applied Technology School'], email: 'omar@example.com', spec: 2, year: 0, projects: [], certificates: [] },
  { id: 'ats-004', name: ['سلمى علي', 'Salma Ali'], school: ['مدرسة التكنولوجيا التطبيقية', 'Applied Technology School'], email: 'salma@example.com', spec: 0, year: 2, projects: [], certificates: [] },
]
const sections: { key: string; title: Copy; icon: IconName }[] = [
  { key: '', title: ['نظرة عامة', 'Overview'], icon: 'home' },
  { key: 'opportunities', title: ['الفرص', 'Opportunities'], icon: 'compass' },
  { key: 'categories', title: ['التصنيفات', 'Categories'], icon: 'brief' },
  { key: 'skills', title: ['المهارات', 'Skills'], icon: 'spark' },
  { key: 'careers', title: ['المسارات المهنية', 'Career paths'], icon: 'route' },
  { key: 'resources', title: ['مصادر التعلّم', 'Learning resources'], icon: 'book' },
  { key: 'students', title: ['الطلاب', 'Students'], icon: 'user' },
  { key: 'tracks', title: ['مسارات التعلّم', 'Learning tracks'], icon: 'route' },
]
const recNames: Record<CatalogKey, Copy> = { categories: ['تصنيف', 'category'], skills: ['مهارة', 'skill'], careers: ['مسار مهني', 'career path'], resources: ['مصدر تعلّم', 'learning resource'] }
const adminPath = (path = '') => `admin${path ? `/${path}` : ''}`
const adminLink = (path = '') => link(adminPath(path))
const all: Copy = ['الكل', 'All']
const edit: Copy = ['تعديل', 'Edit']
const cancel: Copy = ['إلغاء', 'Cancel']
const noMatches: Copy = ['لا توجد نتائج مطابقة.', 'No matching results.']
const added: Copy = ['تاريخ الإضافة', 'Date added']
const statusLabel: Copy = ['الحالة', 'Status']
const typeLabel: Copy = ['النوع', 'Type']
const actions: Copy = ['الإجراءات', 'Actions']
const matches = (q: string, values: string[]) => values.join(' ').toLowerCase().includes(q.trim().toLowerCase())
const text = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim()
const pair = (fd: FormData, key: string): Copy => [text(fd, `${key}0`), text(fd, `${key}1`)]
const safeUrl = (value: string) => { try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false } }
const seed = (): Item[] => opportunities.map((o, i) => ({
  id: o.id, title: o.title, status: (['published', 'draft', 'published', 'unpublished', 'archived', 'draft', 'published'] as State[])[i], type: String(o.type), category: ['tech', 'industry', 'electronics'][o.spec], spec: String(o.spec), year: String(o.year), provider: [o.provider, o.provider], description: o.desc, eligibility: [years[o.year][0], years[o.year][1]], deadline: isoDate(dayOffset(o.days)), url: o.url, created: isoDate(dayOffset(-i - 1)),
}))

function Table({ columns, rows, label }: { columns: string[]; rows: { id: string; cells: ReactNode[] }[]; label: string }) {
  const t = useText()
  if (!rows.length) return <Empty text={t(noMatches)}/>
  return <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto rounded-xl border border-line bg-white">
    <table className="w-full border-collapse text-start text-sm"><caption className="sr-only">{label}</caption>
      <thead className="border-b border-line bg-paper text-muted"><tr>{columns.map(c => <th key={c} scope="col" className="whitespace-nowrap px-5 py-3 text-start font-semibold">{c}</th>)}</tr></thead>
      <tbody className="divide-y divide-line">{rows.map(row => <tr key={row.id} className="hover:bg-paper/70">{row.cells.map((cell, i) => i === 0 ? <th scope="row" key={i} className="min-w-40 px-5 py-2 text-start font-semibold">{cell}</th> : <td key={i} className="px-5 py-2 text-start text-muted">{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
}
function Search({ label, q, set }: { label: string; q: string; set: (q: string) => void }) {
  return <div className="relative w-full"><Icon name="search" size={18} className="absolute start-3 top-4 text-muted"/><input className={`${input} ps-10`} type="search" aria-label={label} placeholder={label} value={q} onChange={e => set(e.target.value)}/></div>
}
function StateBadge({ value }: { value: State }) {
  const t = useText()
  const appearance = { published: 'bg-foam text-navy', draft: 'bg-paper text-muted', unpublished: 'bg-white text-muted', archived: 'bg-line text-ink' }
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 py-1 text-xs font-semibold ${appearance[value]}`}><span className={`size-1.5 rounded-full ${value === 'published' ? 'bg-wave' : 'bg-muted'}`}/>{t(states[value])}</span>
}
function NewOpportunity() {
  const t = useText()
  return <a className={primary} href={adminLink('opportunities/new')}><Icon name="plus"/>{t(['فرصة جديدة', 'New opportunity'])}</a>
}
function OpportunityTable({ items, recent, action }: { items: Item[]; recent?: boolean; action?: (item: Item) => void }) {
  const t = useText(), date = useDate()
  return <Table label={t(recent ? ['الفرص المضافة حديثًا', 'Recently added opportunities'] : ['قائمة الفرص', 'Opportunity list'])}
    columns={[t(['الفرصة', 'Opportunity']), t(typeLabel), t(statusLabel), t(added), t(actions)]}
    rows={items.map(o => ({ id: o.id, cells: [
      <div className="py-1"><div className="break-words">{t(o.title) || o.title.find(Boolean)}</div><div dir="auto" className="mt-0.5 w-fit text-sm font-normal text-muted">{t(o.provider) || o.provider.find(Boolean) || '—'}</div></div>,
      types[Number(o.type)] && o.type !== '' ? t(types[Number(o.type)]) : '—', <StateBadge value={o.status}/>, <time dateTime={o.created} className="whitespace-nowrap">{date(o.created)}</time>,
      <div className="flex gap-4 whitespace-nowrap"><a className={textButton} href={adminLink(`opportunities/${o.id}`)}>{t(edit)}</a>{action && <button className={textButton} aria-label={`${t(actions)}: ${t(o.title) || o.title.find(Boolean)}`} onClick={() => action(o)}><span aria-hidden="true" className="text-xl">⋯</span></button>}</div>,
    ] }))}/>
}
function Overview({ items }: { items: Item[] }) {
  const t = useText(), date = useDate()
  const metrics: { title: Copy; count: number; icon: IconName; path: string }[] = [
    { title: ['الطلاب', 'Students'], count: students.length, icon: 'user', path: 'students' },
    { title: ['الفرص المنشورة', 'Published opportunities'], count: items.filter(x => x.status === 'published').length, icon: 'compass', path: 'opportunities?status=published' },
    { title: ['المسودات', 'Drafts'], count: items.filter(x => x.status === 'draft').length, icon: 'passport', path: 'opportunities?status=draft' },
  ]
  return <>
    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sea"><Icon name="calendar" size={17}/>{date(new Date())}</div>
    <Heading title={t(sections[0].title)} subtitle={t(['تابع الفرص والطلاب من مكان واحد.', 'Manage opportunities and view student records.'])} action={<NewOpportunity/>}/>
    <div className="mb-8 grid gap-4 sm:grid-cols-3">{metrics.map(m => <a key={m.path} href={adminLink(m.path)} className={`${panel} group block p-5 transition-colors hover:border-sea md:p-6`}><div className="flex items-center justify-between gap-2"><span className="grid size-11 place-items-center rounded-xl bg-foam text-sea"><Icon name={m.icon}/></span><span className="text-sea">{arrow}</span></div><p className="mt-4 text-sm font-semibold text-muted">{t(m.title)}</p><p className="mt-1 text-3xl font-bold leading-none">{m.count}</p></a>)}</div>
    <section aria-label={t(['الفرص المضافة حديثًا', 'Recently added opportunities'])}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">{t(['الفرص المضافة حديثًا', 'Recently added opportunities'])}</h2><a className={textButton} href={adminLink('opportunities')}>{t(['عرض كل الفرص', 'View all opportunities'])}{arrow}</a></div>
      <OpportunityTable items={items.slice(0, 5)} recent/>
    </section>
  </>
}
function OpportunityList({ items, categories, initial, action }: { items: Item[]; categories: RecordItem[]; initial: string; action: (item: Item) => void }) {
  const t = useText()
  const [q, setQ] = useState(''), [status, setStatus] = useState(initial), [type, setType] = useState(''), [category, setCategory] = useState('')
  const filtered = items.filter(i => (!status || i.status === status) && (!type || i.type === type) && (!category || i.category === category) && matches(q, [...i.title, ...i.provider]))
  return <><Heading title={t(sections[1].title)} action={<NewOpportunity/>}/>
    <div className={`${panel} mb-4 grid items-end gap-4 p-4 md:grid-cols-[2fr_1fr_1fr_1fr]`}>
      <Search label={t(['ابحث عن فرصة أو جهة', 'Search opportunities or providers'])} q={q} set={setQ}/>
      <Field label={t(statusLabel)}><select className={input} value={status} onChange={e => setStatus(e.target.value)}><option value="">{t(all)}</option>{Object.entries(states).map(([id, name]) => <option key={id} value={id}>{t(name)}</option>)}</select></Field>
      <Field label={t(typeLabel)}><IndexSelect name="type" options={types} all={t(all)} value={type} change={setType}/></Field>
      <Field label={t(['التصنيف', 'Category'])}><select className={input} value={category} onChange={e => setCategory(e.target.value)}><option value="">{t(all)}</option>{categories.map(c => <option value={c.id} key={c.id}>{t(c.name)}</option>)}</select></Field>
    </div>
    <div className="mb-2 flex min-h-11 items-center justify-between gap-3"><p role="status" className="text-sm text-muted">{filtered.length} {t(['نتائج', 'results'])}</p>{(q || status || type || category) && <button className={textButton} onClick={() => { setQ(''); setStatus(''); setType(''); setCategory('') }}>{t(['مسح الفلاتر', 'Clear filters'])}</button>}</div>
    <OpportunityTable items={filtered} action={action}/>
  </>
}

function BilingualFields({ definitions, invalid = [] }: { definitions: { key: string; label: Copy; value?: Copy; long?: boolean }[]; invalid?: string[] }) {
  const t = useText()
  return <div className="grid gap-4 md:grid-cols-2">{(['ar', 'en'] as const).map((lang, i) => <fieldset className={`${panel} grid content-start gap-4 p-5`} key={lang}>
    <legend className="px-2 text-base font-bold">{i === 0 ? t(['المحتوى العربي', 'Arabic content']) : t(['المحتوى الإنجليزي', 'English content'])}</legend>
    {definitions.map(d => {
      const name = `${d.key}${i}`, props = { name, lang, dir: i === 0 ? 'rtl' : 'ltr', className: `${input} ${invalid.includes(name) ? 'border-red-700' : ''}`, defaultValue: d.value?.[i], 'aria-invalid': invalid.includes(name), maxLength: d.long ? 3000 : 160 } as const
      return <Field key={name} label={t(d.label)}>{d.long ? <textarea rows={3} {...props}/> : <input {...props}/>}</Field>
    })}
  </fieldset>)}</div>
}
function OpportunityForm({ item, categories, save }: { item?: Item; categories: RecordItem[]; save: (item: Item) => void }) {
  const t = useText()
  const [invalid, setInvalid] = useState<string[]>([])
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const status: State = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'published' ? 'published' : 'draft'
    const next: Item = { id: item?.id ?? crypto.randomUUID(), created: item?.created ?? isoDate(new Date()), title: pair(fd, 'title'), description: pair(fd, 'description'), eligibility: pair(fd, 'eligibility'), provider: pair(fd, 'provider'), type: text(fd, 'type'), category: text(fd, 'category'), spec: text(fd, 'spec'), year: text(fd, 'year'), deadline: text(fd, 'deadline'), url: text(fd, 'url'), status }
    const missing = status === 'published'
      ? ['title0', 'title1', 'provider0', 'provider1', 'description0', 'description1', 'eligibility0', 'eligibility1', 'type', 'category', 'spec', 'year', 'deadline', 'url'].filter(key => !text(fd, key))
      : next.title.some(Boolean) ? [] : ['title0', 'title1']
    if (next.url && !safeUrl(next.url)) missing.push('url')
    setInvalid(missing)
    if (!missing.length) save(next)
  }
  return <><a className={`${textButton} mb-2`} href={adminLink('opportunities')}>{backArrow}{t(sections[1].title)}</a><Heading title={t(item ? ['تعديل الفرصة', 'Edit opportunity'] : ['فرصة جديدة', 'New opportunity'])} action={item && <StateBadge value={item.status}/>}/>
    <form className="grid gap-5" noValidate onSubmit={submit}>
      {invalid.length > 0 && <Status error>{t(['راجع الحقول المميزة. تحتاج المسودة إلى عنوان، ويتطلب النشر كل الحقول ورابط HTTP أو HTTPS.', 'Review the marked fields. A draft needs a title; publishing requires every field and an HTTP or HTTPS link.'])}</Status>}
      <BilingualFields invalid={invalid} definitions={[
        { key: 'title', label: ['العنوان', 'Title'], value: item?.title }, { key: 'provider', label: ['الجهة المقدّمة', 'Provider'], value: item?.provider }, { key: 'description', label: ['الوصف', 'Description'], value: item?.description, long: true }, { key: 'eligibility', label: ['شروط الأهلية', 'Eligibility'], value: item?.eligibility, long: true },
      ]}/>
      <fieldset className={`${panel} grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3`}><legend className="px-2 font-bold">{t(['بيانات الفرصة', 'Opportunity settings'])}</legend>
        {([{ name: 'type', label: typeLabel, choices: types.map((title, i) => ({ id: String(i), title })) }, { name: 'category', label: ['التصنيف', 'Category'] as Copy, choices: categories.map(c => ({ id: c.id, title: c.name })) }, { name: 'spec', label: ['التخصص', 'Specialization'] as Copy, choices: specialties.map((title, i) => ({ id: String(i), title })) }, { name: 'year', label: ['الصف الدراسي', 'Academic year'] as Copy, choices: years.map((title, i) => ({ id: String(i), title })) }] as const).map(f => <Field key={f.name} label={t(f.label)}><select name={f.name} defaultValue={item?.[f.name] ?? ''} className={`${input} ${invalid.includes(f.name) ? 'border-red-700' : ''}`} aria-invalid={invalid.includes(f.name)}><option value="">{t(['اختر', 'Select'])}</option>{f.choices.map(c => <option key={c.id} value={c.id}>{t(c.title)}</option>)}</select></Field>)}
        <Field label={t(['آخر موعد', 'Deadline'])}><input type="date" name="deadline" defaultValue={item?.deadline} className={`${input} ${invalid.includes('deadline') ? 'border-red-700' : ''}`} aria-invalid={invalid.includes('deadline')}/></Field>
        <Field label={t(['رابط التقديم', 'Application link'])}><input type="url" name="url" dir="ltr" placeholder="https://" defaultValue={item?.url} className={`${input} ${invalid.includes('url') ? 'border-red-700' : ''}`} aria-invalid={invalid.includes('url')}/></Field>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3"><button value="draft" className={secondary}>{t(['حفظ كمسودة', 'Save draft'])}</button><button value="published" className={primary}>{t(['نشر', 'Publish'])}</button><a className={`${textButton} px-2`} href={adminLink('opportunities')}>{t(cancel)}</a></div>
    </form>
  </>
}

function CatalogView({ kind, records, skills, remove }: { kind: CatalogKey; records: RecordItem[]; skills: RecordItem[]; remove: (item: RecordItem) => void }) {
  const t = useText(), [q, setQ] = useState('')
  const title = t(sections.find(s => s.key === kind)!.title)
  return <><Heading title={title} action={<a className={primary} href={adminLink(`${kind}/new`)}><Icon name="plus"/>{t(['إضافة', 'Add'])} {t(recNames[kind])}</a>}/>
    <div className="mb-4 max-w-xl"><Search label={t(['ابحث بالاسم', 'Search by name'])} q={q} set={setQ}/></div>
    <Table label={title} columns={[t(['الاسم', 'Name']), t(['الاسم باللغة الأخرى', 'Name in the other language']), ...(kind === 'careers' ? [t(['المهارات المرتبطة', 'Linked skills'])] : kind === 'resources' ? [t(['الرابط', 'Link'])] : []), t(actions)]} rows={records.filter(r => matches(q, r.name)).map(r => ({ id: r.id, cells: [
      t(r.name), t([r.name[1], r.name[0]]),
      ...(kind === 'careers' ? [<div className="flex flex-wrap gap-1">{skills.filter(s => r.links?.includes(s.id)).map(s => <Badge key={s.id}>{t(s.name)}</Badge>)}</div>] : kind === 'resources' ? [<a className={textButton} href={r.url} target="_blank" rel="noreferrer">{t(['فتح المصدر', 'Open resource'])}<Icon name="external" size={16}/></a>] : []),
      <div className="flex gap-4 whitespace-nowrap"><a className={textButton} href={adminLink(`${kind}/${r.id}`)}>{t(edit)}</a><button className={textButton} onClick={() => remove(r)}>{t(['حذف', 'Delete'])}</button></div>,
    ] }))}/>
  </>
}
function CatalogForm({ kind, item, skills, save }: { kind: CatalogKey; item?: RecordItem; skills: RecordItem[]; save: (item: RecordItem) => void }) {
  const t = useText(), [invalid, setInvalid] = useState<string[]>([])
  return <><a className={`${textButton} mb-2`} href={adminLink(kind)}>{backArrow}{t(sections.find(s => s.key === kind)!.title)}</a><Heading title={`${t(item ? edit : ['إضافة', 'Add'])} ${t(recNames[kind])}`}/>
    <form className="grid max-w-4xl gap-5" noValidate onSubmit={e => {
      e.preventDefault()
      const fd = new FormData(e.currentTarget), name = pair(fd, 'name'), url = text(fd, 'url'), links = fd.getAll('skills').map(String)
      const errors = ['name0', 'name1'].filter(key => !text(fd, key))
      if (kind === 'resources' && !safeUrl(url)) errors.push('url')
      if (kind === 'careers' && !links.length) errors.push('skills')
      setInvalid(errors)
      if (!errors.length) save({ id: item?.id ?? crypto.randomUUID(), name, ...(kind === 'resources' ? { url } : {}), ...(kind === 'careers' ? { links } : {}) })
    }}>
      {invalid.length > 0 && <Status error>{t(['أكمل الحقول المطلوبة وراجع القيم المميزة.', 'Complete the required fields and review the marked values.'])}</Status>}
      <BilingualFields definitions={[{ key: 'name', label: ['الاسم', 'Name'], value: item?.name }]} invalid={invalid}/>
      {kind === 'resources' && <Field label={t(['رابط المصدر', 'Resource URL'])}><input className={`${input} ${invalid.includes('url') ? 'border-red-700' : ''}`} aria-invalid={invalid.includes('url')} type="url" name="url" dir="ltr" defaultValue={item?.url}/></Field>}
      {kind === 'careers' && <fieldset className={`${panel} p-4`} aria-invalid={invalid.includes('skills')}><legend className="px-2 font-semibold">{t(['المهارات المرتبطة', 'Linked skills'])}</legend>{skills.length ? skills.map(s => <label key={s.id} className="flex min-h-11 items-center gap-3 text-sm text-muted"><input className="size-4 accent-sea" type="checkbox" name="skills" value={s.id} defaultChecked={item?.links?.includes(s.id)}/>{t(s.name)}</label>) : <p className="text-sm text-muted">{t(['أضف مهارة قبل إنشاء مسار.', 'Add a skill before creating a path.'])}</p>}</fieldset>}
      <div className="flex gap-4"><button className={primary}>{t(['حفظ', 'Save'])}</button><a className={textButton} href={adminLink(kind)}>{t(cancel)}</a></div>
    </form>
  </>
}
function Students({ id }: { id: string }) {
  const t = useText(), [q, setQ] = useState('')
  const student = students.find(s => s.id === id)
  if (id && !student) return <Empty text={t(['الطالب غير موجود.', 'Student not found.'])} action={<a className={secondary} href={adminLink('students')}>{t(sections[6].title)}</a>}/>
  if (student) return <><a className={`${textButton} mb-2`} href={adminLink('students')}>{backArrow}{t(sections[6].title)}</a><Heading title={t(student.name)} action={<Badge>{t(['للقراءة فقط', 'Read-only'])}</Badge>}/>
    <dl className={`${panel} mb-5 grid gap-5 p-6 sm:grid-cols-2`}>{([
      [['رقم الطالب', 'Student ID'], student.id], [['المدرسة', 'School'], t(student.school)], [['البريد الإلكتروني', 'Email'], student.email], [['التخصص', 'Specialization'], t(specialties[student.spec])], [['الصف الدراسي', 'Academic year'], t(years[student.year])],
    ] as [Copy, string][]).map(([title, value]) => <div key={title[1]}><dt className="text-sm font-semibold">{t(title)}</dt><dd dir="auto" className="mt-1 w-fit text-sm text-muted">{value}</dd></div>)}</dl>
    <div className="grid gap-4 md:grid-cols-2">{([{ title: ['المشروعات', 'Projects'], rows: student.projects }, { title: ['الشهادات', 'Certificates'], rows: student.certificates }] as { title: Copy; rows: Copy[] }[]).map(group => <section key={group.title[1]} className={`${panel} p-5`}><h2 className="mb-3 text-lg font-bold">{t(group.title)}</h2>{group.rows.length ? <ul className="grid gap-2">{group.rows.map(r => <li key={r[1]} className="rounded-lg bg-paper p-3 text-sm text-muted">{t(r)}</li>)}</ul> : <p className="text-sm text-muted">{t(['لا توجد عناصر بعد.', 'No records yet.'])}</p>}</section>)}</div>
  </>
  return <><Heading title={t(sections[6].title)} subtitle={t(['عرض بيانات الطلاب وجوازات مهاراتهم دون تعديلها.', 'View student records and Skills Passports without editing them.'])}/><div className="mb-4 max-w-xl"><Search label={t(['ابحث بالاسم أو البريد أو الرقم', 'Search by name, email, or ID'])} q={q} set={setQ}/></div>
    <Table label={t(sections[6].title)} columns={[t(['الطالب', 'Student']), t(['رقم الطالب', 'Student ID']), t(['التخصص', 'Specialization']), t(['الصف الدراسي', 'Academic year']), t(actions)]} rows={students.filter(s => matches(q, [...s.name, s.email, s.id])).map(s => ({ id: s.id, cells: [<div>{t(s.name)}<p dir="ltr" className="w-fit text-sm font-normal text-muted">{s.email}</p></div>, <bdi className="whitespace-nowrap">{s.id}</bdi>, t(specialties[s.spec]), t(years[s.year]), <a className={`${textButton} whitespace-nowrap`} href={adminLink(`students/${s.id}`)}>{t(['عرض التفاصيل', 'View details'])}{arrow}</a>] }))}/>
  </>
}

type Prompt = { title: Copy; message: string; choices: { title: Copy; run: () => void }[] }
function Dialog({ prompt, close }: { prompt: Prompt | null; close: () => void }) {
  const t = useText(), ref = useRef<HTMLDialogElement>(null), cancelRef = useRef<HTMLButtonElement>(null)
  const open = !!prompt
  useEffect(() => {
    if (open) { ref.current?.showModal(); cancelRef.current?.focus() }
    else ref.current?.close()
  }, [open])
  return <dialog ref={ref} aria-labelledby="admin-dialog-title" aria-describedby="admin-dialog-message" onCancel={e => { e.preventDefault(); close() }} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-ink/45">
    {prompt && <><h2 id="admin-dialog-title" className="text-xl font-bold">{t(prompt.title)}</h2><p id="admin-dialog-message" className="mt-2 break-words text-sm leading-6 text-muted">{prompt.message}</p><div className="mt-5 flex flex-wrap gap-2"><button ref={cancelRef} className={secondary} onClick={close}>{t(cancel)}</button>{prompt.choices.map((choice, i) => <button key={i} className={primary} onClick={choice.run}>{t(choice.title)}</button>)}</div></>}
  </dialog>
}

function TrackList({ tracks, remove }: { tracks: Track[]; remove: (track: Track) => void }) {
  const t = useText(), [q, setQ] = useState('')
  const title = t(['مسارات التعلّم', 'Learning tracks'])
  return <><Heading title={title} subtitle={t(['نظّم المراحل واربط المهارات ومصادر التعلّم.', 'Organize stages and link skills and learning resources.'])} action={<a className={primary} href={adminLink('tracks/new')}><Icon name="plus"/>{t(['مسار جديد', 'New track'])}</a>}/>
    <div className="mb-4 max-w-xl"><Search label={t(['ابحث عن مسار', 'Search tracks'])} q={q} set={setQ}/></div>
    <Table label={title} columns={[t(['المسار', 'Track']), t(['التخصص', 'Specialization']), t(['المراحل', 'Stages']), t(['المهارات', 'Skills']), t(actions)]} rows={tracks.filter(track => matches(q, track.title)).map(track => ({
      id: track.id, cells: [t(track.title), track.spec === '' ? t(['غير محدد', 'Not set']) : t(specialties[Number(track.spec)]), track.stages.length, new Set(track.stages.flatMap(s => s.skills)).size, <div className="flex gap-4 whitespace-nowrap"><a className={textButton} href={adminLink(`tracks/${track.id}`)}>{t(edit)}</a><button className={textButton} onClick={() => remove(track)}>{t(['حذف', 'Delete'])}</button></div>],
    }))}/>
  </>
}

const newStage = (): Stage => ({ id: crypto.randomUUID(), title: ['', ''], skills: [], resource: '' })
function TrackEditor({ track, skills, resources, save }: { track?: Track; skills: Skill[]; resources: Resource[]; save: (value: Track) => void }) {
  const t = useText()
  const [stages, setStages] = useState(() => track?.stages ?? [newStage()])
  const [error, setError] = useState(false)
  const patch = (id: string, change: Partial<Stage>) => setStages(prev => prev.map(s => s.id === id ? { ...s, ...change } : s))
  const move = (from: number, offset: number) => setStages(prev => { const next = [...prev]; const to = from + offset; if (to >= 0 && to < next.length) [next[from], next[to]] = [next[to], next[from]]; return next })
  return <><a className={`${textButton} mb-2`} href={adminLink('tracks')}>{backArrow}{t(['مسارات التعلّم', 'Learning tracks'])}</a><Heading title={t(track ? ['تعديل مسار التعلّم', 'Edit learning track'] : ['مسار جديد', 'New track'])}/>
    <form className="grid gap-5" noValidate onSubmit={e => {
      e.preventDefault()
      const fd = new FormData(e.currentTarget), title = pair(fd, 'title'), reason = pair(fd, 'reason')
      const ordered = stages.map(s => ({ ...s, title: s.title.map(v => v.trim()) as Copy }))
      if (!title.every(Boolean) || !reason.every(Boolean) || !ordered.length || ordered.some(s => !s.title.every(Boolean) || !s.skills.length || !s.resource)) { setError(true); return }
      save({ id: track?.id ?? crypto.randomUUID(), title, reason, stages: ordered, spec: text(fd, 'spec'), interest: text(fd, 'interest'), goal: text(fd, 'goal') })
    }}>
      {error && <Status error>{t(['أكمل العناوين وأسباب الاقتراح باللغتين، واربط مهارة ومصدرًا بكل مرحلة.', 'Fill both languages for titles and the recommendation reason, and link a skill and resource to every stage.'])}</Status>}
      <BilingualFields definitions={[{ key: 'title', label: ['اسم المسار', 'Track name'], value: track?.title }, { key: 'reason', label: ['سبب الاقتراح', 'Recommendation reason'], value: track?.reason }]}/>
      <div className={`${panel} grid gap-4 p-5 sm:grid-cols-3`}>
        <Field label={t(['التخصص', 'Specialization'])}><IndexSelect name="spec" options={specialties} value={track?.spec ?? ''} all={t(['غير محدد', 'Not set'])}/></Field>
        <Field label={t(['الاهتمام المطابق', 'Matching interest'])}><IndexSelect name="interest" options={interestOptions} value={track?.interest ?? ''} all={t(['غير محدد', 'Not set'])}/></Field>
        <Field label={t(['الهدف المطابق', 'Matching goal'])}><IndexSelect name="goal" options={goalOptions} value={track?.goal ?? ''} all={t(['غير محدد', 'Not set'])}/></Field>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">{t(['مراحل الخريطة', 'Roadmap stages'])}</h2><button className={secondary} type="button" onClick={() => setStages(prev => [...prev, newStage()])}><Icon name="plus"/>{t(['إضافة مرحلة', 'Add stage'])}</button></div>
      {!stages.length && <Empty text={t(['أضف مرحلة واحدة على الأقل.', 'Add at least one stage.'])}/>}
      {stages.map((s, index) => <fieldset key={s.id} className={`${panel} grid gap-4 p-4 md:p-5`}>
        <legend className="px-2 font-semibold">{t(['المرحلة', 'Stage'])} {index + 1}</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={index === 0} onClick={() => move(index, -1)} className={`${textButton} px-2 disabled:text-muted`}>{t(['نقل لأعلى', 'Move up'])}</button>
          <button type="button" disabled={index === stages.length - 1} onClick={() => move(index, 1)} className={`${textButton} px-2 disabled:text-muted`}>{t(['نقل لأسفل', 'Move down'])}</button>
          <button type="button" className={`${textButton} ms-auto px-2`} onClick={() => setStages(prev => prev.filter(x => x.id !== s.id))}>{t(['إزالة المرحلة', 'Remove stage'])}</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">{(['ar', 'en'] as const).map((lang, i) => <Field key={lang} label={t(i === 0 ? ['العنوان بالعربية', 'Arabic title'] : ['العنوان بالإنجليزية', 'English title'])}><input className={input} aria-invalid={error && !s.title[i].trim()} lang={lang} dir={i === 0 ? 'rtl' : 'ltr'} value={s.title[i]} maxLength={120} onChange={e => patch(s.id, { title: i === 0 ? [e.target.value, s.title[1]] : [s.title[0], e.target.value] })}/></Field>)}</div>
        <fieldset aria-invalid={error && !s.skills.length}><legend className="mb-2 text-sm font-semibold">{t(['المهارات المرتبطة', 'Linked skills'])}</legend>
          <div className="flex flex-wrap gap-2">{skills.map(skill => <button key={skill.id} type="button" aria-pressed={s.skills.includes(skill.id)} className={`flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${s.skills.includes(skill.id) ? 'border-sea bg-foam text-navy' : 'border-line bg-white text-sea hover:bg-paper'}`} onClick={() => patch(s.id, { skills: s.skills.includes(skill.id) ? s.skills.filter(id => id !== skill.id) : [...s.skills, skill.id] })}>{s.skills.includes(skill.id) && <Icon name="check" size={16}/>} {t(skill.name)}</button>)}</div>
          {!skills.length && <a href={adminLink('skills')} className={textButton}>{t(['إدارة المهارات', 'Manage skills'])}</a>}
        </fieldset>
        <Field label={t(['مصدر التعلّم', 'Learning resource'])}><select className={input} aria-invalid={error && !s.resource} value={s.resource} onChange={e => patch(s.id, { resource: e.target.value })}><option value="">{t(['اختر مصدرًا', 'Select a resource'])}</option>{resources.map(r => <option key={r.id} value={r.id}>{t(r.name)}</option>)}</select></Field>
      </fieldset>)}
      <div className="flex gap-4"><button className={primary}>{t(['حفظ المسار', 'Save track'])}</button><a href={adminLink('tracks')} className={textButton}>{t(cancel)}</a></div>
    </form>
  </>
}

export default function Admin({ section = '', detail = '', en, switchLang, tracks, setTracks, skills, setSkills, resources, setResources }: {
  section?: string; detail?: string; en: boolean; switchLang: () => void; tracks: Track[]; setTracks: (value: Track[]) => void; skills: Skill[]; setSkills: (value: Skill[]) => void; resources: Resource[]; setResources: (value: Resource[]) => void
}) {
  const t = useText()
  const [items, setItems] = useState(seed)
  const [localRecords, setRecords] = useState(catalog)
  const records = { ...localRecords, skills, resources }
  const [notice, setNotice] = useState<{ section: string; copy: Copy; error?: boolean } | null>(null)
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [menu, setMenu] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const [area, query] = section.split('?')
  const current = sections.find(s => s.key === area) || sections[0]
  const active = current.key
  const fixedStatus = new URLSearchParams(query).get('status') ?? ''
  useEffect(() => {
    setMenu(false); setPrompt(null)
    if (mainRef.current?.getClientRects().length) { window.scrollTo(0, 0); mainRef.current.focus({ preventScroll: true }) }
  }, [section, detail])
  useEffect(() => { if (notice && notice.section !== active) setNotice(null) }, [active])
  const message = (copy: Copy, error?: boolean) => setNotice({ section: active, copy, error })
  const confirm = (title: Copy, label: string, action: Copy, run: () => void) => setPrompt({ title, message: label, choices: [{ title: action, run: () => { setPrompt(null); run() } }] })
  const saveOpportunity = (next: Item) => {
    setItems(previous => previous.some(x => x.id === next.id) ? previous.map(x => x.id === next.id ? next : x) : [next, ...previous])
    message(next.status === 'published' ? ['تم نشر الفرصة.', 'Opportunity published.'] : ['تم حفظ المسودة.', 'Draft saved.'])
    go(adminPath('opportunities'))
  }
  const options = (item: Item) => {
    const title = t(item.title) || item.title.find(Boolean) || ''
    const transitions: { status: State; title: Copy }[] = item.status === 'archived'
      ? [{ status: 'draft', title: ['استعادة كمسودة', 'Restore as draft'] }]
      : [...(item.status === 'published' ? [{ status: 'unpublished' as const, title: ['إلغاء النشر', 'Unpublish'] as Copy }] : []), { status: 'archived', title: ['أرشفة', 'Archive'] }]
    setPrompt({ title: actions, message: title, choices: transitions.map(option => ({ title: option.title, run: () => confirm(['تأكيد تغيير الحالة', 'Confirm status change'], `${title} — ${t(states[option.status])}`, ['تأكيد', 'Confirm'], () => {
      setItems(previous => previous.map(x => x.id === item.id ? { ...x, status: option.status } : x))
      message(['تم تحديث حالة الفرصة.', 'Opportunity status updated.'])
    }) })) })
  }
  const remove = (kind: CatalogKey, item: RecordItem) => {
    if ((kind === 'categories' && items.some(o => o.category === item.id)) || (kind === 'skills' && (records.careers.some(c => c.links?.includes(item.id)) || tracks.some(track => track.stages.some(s => s.skills.includes(item.id))))) || (kind === 'resources' && tracks.some(track => track.stages.some(s => s.resource === item.id)))) {
      message(['لا يمكن الحذف قبل إزالة الارتباطات بهذا العنصر.', 'Remove this record’s links before deleting it.'], true)
      return
    }
    confirm(['تأكيد الحذف', 'Confirm deletion'], t(item.name), ['حذف', 'Delete'], () => {
      if (kind === 'skills') setSkills(skills.filter(r => r.id !== item.id))
      else if (kind === 'resources') setResources(resources.filter(r => r.id !== item.id))
      else setRecords(previous => ({ ...previous, [kind]: previous[kind].filter(r => r.id !== item.id) }))
      message(['تم حذف العنصر.', 'Record deleted.'])
    })
  }
  let view: ReactNode = <Overview items={items}/>
  if (active === 'opportunities') {
    const item = items.find(o => o.id === detail)
    view = detail
      ? (detail === 'new' || item ? <OpportunityForm key={detail} item={item} categories={records.categories} save={next => next.status === 'published' ? confirm(['تأكيد النشر', 'Confirm publication'], t(next.title), ['نشر', 'Publish'], () => saveOpportunity(next)) : saveOpportunity(next)}/> : <Empty text={t(['الفرصة غير موجودة.', 'Opportunity not found.'])}/>)
      : <OpportunityList key={section} items={items} categories={records.categories} initial={fixedStatus} action={options}/>
  } else if (active === 'students') view = <Students id={detail}/>
  else if (active === 'tracks') {
    const track = tracks.find(x => x.id === detail)
    view = detail
      ? track || detail === 'new' ? <TrackEditor key={detail} track={track} skills={skills} resources={resources} save={next => {
        setTracks(track ? tracks.map(x => x.id === next.id ? next : x) : [...tracks, next])
        message(['تم حفظ المسار.', 'Track saved.']); go(adminPath('tracks'))
      }}/> : <Empty text={t(['المسار غير موجود.', 'Track not found.'])}/>
      : <TrackList tracks={tracks} remove={item => confirm(['تأكيد حذف المسار', 'Confirm track deletion'], t(item.title), ['حذف', 'Delete'], () => {
        setTracks(tracks.filter(x => x.id !== item.id)); message(['تم حذف المسار.', 'Track deleted.'])
      })}/>
  }
  else if (active) {
    const kind = active as CatalogKey, item = records[kind].find(r => r.id === detail)
    view = detail
      ? (detail === 'new' || item ? <CatalogForm key={`${kind}/${detail}`} kind={kind} item={item} skills={records.skills} save={next => {
        if (kind === 'skills') setSkills(item ? skills.map(s => s.id === next.id ? { ...s, name: next.name } : s) : [...skills, { id: next.id, name: next.name }])
        else if (kind === 'resources' && next.url) {
          const resource = { id: next.id, name: next.name, url: next.url }
          setResources(item ? resources.map(r => r.id === next.id ? resource : r) : [...resources, resource])
        }
        else setRecords(previous => ({ ...previous, [kind]: previous[kind].some(r => r.id === next.id) ? previous[kind].map(r => r.id === next.id ? next : r) : [...previous[kind], next] }))
        message(['تم حفظ العنصر.', 'Record saved.']); go(adminPath(kind))
      }}/> : <Empty text={t(['العنصر غير موجود.', 'Record not found.'])}/>)
      : <CatalogView key={kind} kind={kind} records={records[kind]} skills={records.skills} remove={r => remove(kind, r)}/>
  }
  const navigation = <nav aria-label={t(['أقسام الإدارة', 'Admin sections'])} className="grid gap-1">{sections.map(s => <a key={s.key} className={`flex min-h-12 items-center gap-3 rounded-lg px-3 text-sm font-semibold ${active === s.key ? 'bg-foam text-navy' : 'text-white hover:bg-white/10'}`} aria-current={active === s.key ? 'page' : undefined} href={adminLink(s.key)} onClick={() => setMenu(false)}><Icon name={s.icon} size={19}/>{t(s.title)}</a>)}</nav>
  return <div className="flex min-h-dvh bg-paper">
    <aside className="hidden w-64 shrink-0 bg-navy text-white md:block">
      <div className="sticky top-0 flex min-h-dvh flex-col px-4 pb-4 pt-5">
        <div className="flex justify-start px-3"><Brand inverse/></div>
        <div className="mx-3 mb-3 mt-5 border-t border-white/20 pt-5 text-sm font-semibold text-soft">{t(['مساحة الإدارة', 'Admin workspace'])}</div>
        {navigation}
        <div className="mt-auto pt-8"><a className="flex min-h-12 items-center gap-3 rounded-lg border border-white/25 px-3 text-sm font-semibold text-soft hover:bg-white/10" href={link('')}><Icon name="external" size={18}/>{t(['عرض موقع الطلاب', 'View student site'])}</a></div>
      </div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="relative z-10 border-b border-line bg-white">
        <div className="flex min-h-18 items-center justify-between gap-2 px-4 md:px-8 xl:px-10">
          <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <button className="grid size-11 shrink-0 place-items-center rounded-lg text-sea hover:bg-paper md:hidden" aria-label={t(['فتح القائمة', 'Toggle menu'])} aria-expanded={menu} aria-controls="admin-mobile-nav" onClick={() => setMenu(v => !v)}><Icon name={menu ? 'close' : 'menu'}/></button>
            <a href={adminLink()} className={`${textButton} hidden md:inline-flex`}><Icon name="home" size={17}/>{t(['لوحة الإدارة', 'Admin dashboard'])}</a><span aria-hidden="true" className="hidden text-muted md:inline">/</span><span className="text-ink">{t(current.title)}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button aria-label={en ? 'التبديل إلى العربية' : 'Switch to English'} onClick={switchLang} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm font-semibold text-sea hover:bg-paper"><Icon name="globe" size={17}/><span lang={en ? 'ar' : 'en'}>{en ? 'العربية' : 'EN'}</span></button>
            <div className="hidden items-center gap-2 border-s border-line ps-3 sm:flex"><span className="grid size-9 place-items-center rounded-full bg-foam text-sea"><Icon name="user" size={17}/></span><span className="text-sm font-semibold">{t(['مشرف', 'Admin'])}</span></div>
          </div>
        </div>
        {menu && <div id="admin-mobile-nav" className="absolute inset-x-0 top-full bg-navy p-4 text-white md:hidden">{navigation}<a className="mt-2 flex min-h-11 items-center px-3 text-sm text-soft" href={link('')}>{t(['عرض موقع الطلاب', 'View student site'])}</a></div>}
      </header>
      <main ref={mainRef} tabIndex={-1} className="mx-auto max-w-7xl px-4 pb-8 pt-8 outline-none md:px-8 xl:px-10">
        {notice?.section === active && <div className="mb-5"><Status error={notice.error}>{t(notice.copy)}</Status></div>}
        {view}
        <p className="mt-6 text-sm text-muted">{t(active === 'tracks' || active === 'skills' || active === 'resources' ? ['نموذج تجريبي · تُحفظ التغييرات في هذا المتصفح.', 'Prototype · Changes are saved in this browser.'] : ['نموذج تجريبي · التغييرات متاحة خلال الجلسة فقط.', 'Prototype · Changes are kept for this session only.'])}</p>
      </main>
    </div>
    <Dialog prompt={prompt} close={() => setPrompt(null)}/>
  </div>
}
