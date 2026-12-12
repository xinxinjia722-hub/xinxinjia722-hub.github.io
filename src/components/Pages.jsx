import {
  ArrowRight, Award, BookOpen, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ChevronUp,
  Cpu, ExternalLink, Eye, Film, FolderHeart, FolderOpen, GraduationCap, Heart, ImageOff, Images,
  MapPin, MessageCircle, Monitor, Music2, PackageOpen, Play, Radio, Send, Sparkles,
  Star, ThumbsUp, Trophy, UserRound, Wrench, X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { albums, assets, diaries, guestMessages, moments, profile, profileEducation, profileExperiences, profileSkills, profileTools, stats } from '../data'
import { statusData } from '../statusData'
import { Window } from './Window'
import { Modal } from './Modal'
import { ResponsiveImage, getImageSource } from './ResponsiveImage'
import { ZoomableImage } from './ZoomableImage'

function scrollToContent(element) {
  if (!element) return
  const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0
  window.scrollTo({
    top: window.scrollY + element.getBoundingClientRect().top - headerHeight - 16,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
}

export function HomePage({ onNavigate, onEnter, likeCount, onLike, statusLikes, onStatusLike }) {
  const pinnedDiary = diaries.find((diary) => diary.id === 'log-07')
  const [guideOpen, setGuideOpen] = useState(false)
  const contentStats = [
    [diaries.length, '篇日志'],
    [albums.filter((album) => album.type === 'video').reduce((total, album) => total + album.files.length, 0), '条视频'],
    [albums.filter((album) => album.type === 'image').reduce((total, album) => total + album.files.length, 0), '件图片作品'],
  ]

  return (
    <>
      <section className="hero" id="top">
        <button className={`home-like-button ${likeCount > 5201314 ? 'is-liked' : ''}`} onClick={onLike} aria-label="为主页点赞" aria-live="polite"><Heart size={17} fill={likeCount > 5201314 ? 'currentColor' : 'none'} /><span><b>{likeCount}</b><small>给空间点赞</small></span></button>
        <div className="hero-decoration hero-star-one">✦</div>
        <div className="hero-decoration hero-star-two">★</div>
        <div className="hero-decoration hero-butterfly">ʚɞ</div>
        <div className="hero-copy">
          <p className="online-kicker"><span /> WELCOME TO XIN'S SPACE // ONLINE</p>
          <div className="hero-label">SPACE OWNER</div>
          <h1>{profile.name}</h1>
          <p className="hero-nickname">{profile.nickname}</p>
          <div className="identity-tags">{profile.identity.map((item) => <span key={item}>{item}</span>)}</div>
          <blockquote>“穿越2008的互联网浪漫，<br />加载2026年的未来幻想。”</blockquote>
          <button className="home-guide-button" onClick={() => setGuideOpen(true)} aria-haspopup="dialog"><BookOpen size={23} /><span><b>快速导览</b><small>网站介绍 · 直达经历与作品</small></span><ArrowRight size={20} /></button>
          <div className="hero-actions">
            <button className="chrome-button chrome-button-primary" onClick={onEnter}><Sparkles size={17} /> <span><b>ENTER XIN'S SPACE</b><small>进入作品空间</small></span></button>
            <button className="chrome-button" onClick={() => onNavigate('guestbook')}><MessageCircle size={17} /> <span><b>LEAVE A MESSAGE</b><small>留言</small></span></button>
          </div>
        </div>
        <div className="digital-bedroom" aria-label="Xin的数字房间">
          <div className="holo-panel holo-panel-top"><span>MEMORY_2008</span><i /><i /><i /></div>
          <div className="room-poster">AI<br />DREAM<br />CACHE</div>
          <div className="crt-shell">
            <div className="crt-screen"><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" loading="eager" src={assets.profileAvatar} alt="贾新鑫与卡通人物合影" /><span>OWNER_CAM // XIN</span></div>
            <i className="crt-button" />
          </div>
          <div className="desk-surface"><i className="keyboard" /><i className="compact-disc" /><i className="headphones" /></div>
          <div className="pixel-sticker">★ XIN.EXE READY</div>
          <div className="room-status"><span>AI ENERGY</span><b>88%</b><i><em /></i></div>
        </div>
        <button className="scroll-cue" onClick={() => scrollToContent(document.getElementById('main-space'))}>SCROLL TO SPACE <span>↓</span></button>
      </section>

      <section className="space-dashboard" id="main-space">
        <aside className="dashboard-left">
          <Window title="Xin's Profile" meta="USER CARD" className="profile-window">
            <div className="profile-avatar"><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" src={assets.profileAvatar} alt="贾新鑫空间头像" /><span>ONLINE</span></div>
            <h2>{profile.nickname}</h2>
            <dl>
              <div><dt>姓名</dt><dd>{profile.name}</dd></div>
              <div><dt>身份</dt><dd>AI视觉创作者</dd></div>
              <div><dt>状态</dt><dd className="online-text">● {profile.status}</dd></div>
              <div><dt>等级</dt><dd>{profile.level}</dd></div>
            </dl>
            <p className="profile-signature">{profile.positioning}</p>
            <button className="window-link" onClick={() => onNavigate('profile')}>查看完整档案 <ArrowRight size={14} /></button>
          </Window>
          <Window title="空间装扮" meta="DRESS UP">
            <div className="decoration-grid"><span>Y2K</span><span>2008</span><span>AI</span><span>★</span></div>
            <p className="tiny-copy">当前皮肤：未来粉色数字卧室</p>
          </Window>
        </aside>

        <main className="dashboard-center">
          <Window title="置顶日志" meta="PINNED DIARY">
            <article className="pinned-diary">
              <ResponsiveImage sizes="(max-width: 720px) 80vw, 340px" src={pinnedDiary.featuredWorks[0].poster} alt="与爱为舞实习作品《从夯到拉排名》封面" />
              <div><span>{pinnedDiary.period} · 新媒体运营实习</span><h2>{pinnedDiary.title}</h2><p>{pinnedDiary.lead}</p><button className="window-link" onClick={() => onNavigate('diary', pinnedDiary.id)}>进入日志 <BookOpen size={14} /></button></div>
            </article>
          </Window>
          <Window title="最新动态" meta="XIN'S FEED" className="feed-window">
            <div className="status-composer"><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" src={assets.profileAvatar} alt="" /><span>Xin今天在创造什么？</span><button onClick={() => onNavigate('moments')}>去看说说</button></div>
            {moments.slice(0, 3).map((moment) => <MomentItem key={moment.id} moment={moment} compact liked={Boolean(statusLikes[moment.id])} onLike={() => onStatusLike(moment.id)} />)}
            <button className="view-all-button" onClick={() => onNavigate('moments')}>查看全部说说 <ArrowRight size={15} /></button>
          </Window>
        </main>

        <aside className="dashboard-right">
          <Window title="空间统计" meta="SPACE DATA" className="stats-window">
            <div className="stats-grid">{contentStats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}</div>
            <div className="stats-grid stats-popularity">{stats.map(([value, label]) => <div key={label}><b>{label === '点赞' ? likeCount : value}</b><span>{label}</span></div>)}</div>
            <p className="stats-note">人气数字为空间装饰展示</p>
          </Window>
          <Window title="最近访客" meta="VISITORS">
            <div className="visitor-list">
              <Visitor initials="AI" name="AI设计观察员" time="刚刚访问" />
              <Visitor initials="HR" name="互联网HR" time="5分钟前访问" />
              <Visitor initials="文" name="文化探索者" time="今天访问" />
            </div>
            <p className="stats-note">空间装扮中的虚拟访客</p>
          </Window>
          <Window title="时代彩蛋" meta="MEMORY">
            <div className="qq-easter-egg"><b>今日空间幸运数字</b><strong>666</strong><span>踩一踩，好运加载中 ✦</span></div>
          </Window>
        </aside>
      </section>
      {guideOpen && <SiteGuide onClose={() => setGuideOpen(false)} />}
    </>
  )
}

function SiteGuide({ onClose }) {
  const followLink = () => {
    onClose()
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <Modal className="site-guide" labelledBy="site-guide-title" onClose={onClose}>
      <section className="site-guide-window xp-window">
        <header className="xp-titlebar"><h2 id="site-guide-title">快速导览</h2><button className="icon-button" onClick={onClose} aria-label="关闭快速导览" autoFocus><X size={16} /></button></header>
        <div className="site-guide-body">
          <p className="site-guide-intro">你好，我是贾新鑫。这里是我的个人空间，用旧式空间的样子，记录文旅调研、新媒体运营和 AI 创作的经历。</p>
          <p className="site-guide-path">初次来访，可以先看个人档了解背景，再读实习日志，最后到相册看作品。下面的链接都能直接带你过去。</p>
          <div className="site-guide-grid">
            <section className="site-guide-card"><UserRound size={22} /><h3>个人档</h3><p>教育背景、能力与工具、工作经历和荣誉成就。</p><a href="#/profile" onClick={followLink}>查看个人档 <ArrowRight size={14} /></a></section>
            <section className="site-guide-card"><BookOpen size={22} /><h3>日志</h3><p>具体做过什么、负责哪些环节，以及代表成果。</p><div className="site-guide-links"><a href="#/diary?entry=log-07" onClick={followLink}>与爱为舞实习 <ArrowRight size={14} /></a><a href="#/diary?entry=log-04" onClick={followLink}>国家地理实习 <ArrowRight size={14} /></a></div></section>
            <section className="site-guide-card"><Images size={22} /><h3>相册</h3><p>按文件夹浏览视频、图文、Logo 与海报作品。</p><div className="site-guide-links"><a href="#/albums?type=video&folder=aigc-video" onClick={followLink}>看视频作品 <ArrowRight size={14} /></a><a href="#/albums?type=image&folder=aiw-xiaohongshu" onClick={followLink}>看图片作品 <ArrowRight size={14} /></a></div></section>
            <section className="site-guide-card"><MessageCircle size={22} /><h3>说说</h3><p>片场、展会、调研和做片过程里的轻松花絮。</p><a href="#/moments" onClick={followLink}>看看轻松花絮 <ArrowRight size={14} /></a></section>
          </div>
          <div className="site-guide-projects"><span>也做了两个 Vibe Coding 小项目</span><div className="site-guide-links"><a href="#/diary?entry=log-08" onClick={followLink}>TripJ 旅友局 <ArrowRight size={14} /></a><a href="#/diary?entry=log-09" onClick={followLink}>视频工作台 <ArrowRight size={14} /></a></div></div>
        </div>
      </section>
    </Modal>
  )
}

function Visitor({ initials, name, time }) {
  return <div className="visitor"><i>{initials}</i><span><b>{name}</b><small>{time}</small></span></div>
}

function getStatusImages(status) {
  if (status.images) return status.images
  return status.image ? [{ src: status.image, alt: status.imageAlt || status.mood }] : []
}

function MomentItem({ moment, compact = false, liked, onLike }) {
  const photo = getStatusImages(moment)[0]

  return (
    <article className={`moment-item ${compact ? 'moment-compact' : ''}`}>
      <div className="moment-avatar"><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" src={assets.profileAvatar} alt="" /><span /></div>
      <div className="moment-main">
        <header><b>{profile.nickname}</b><time>{moment.date}</time></header>
        <span className="mood-tag">{moment.mood}</span>
        <p>{moment.text}</p>
        {photo && <ResponsiveImage className="moment-image" src={photo.src} alt={photo.alt} />}
        {moment.location && <small className="moment-location"><MapPin size={12} /> {moment.location}</small>}
        <footer><button className={liked ? 'is-liked' : ''} onClick={onLike} aria-pressed={liked}><ThumbsUp size={13} /> {liked ? '已赞' : '赞'} {(moment.likes || 0) + Number(liked)}</button><span>来自 XIN'S SPACE</span></footer>
      </div>
    </article>
  )
}

function getSelectedDiaryId() {
  const query = window.location.hash.split('?')[1] || ''
  const requestedId = new URLSearchParams(query).get('entry')
  return diaries.some((diary) => diary.id === requestedId) ? requestedId : diaries[0].id
}

export function DiaryPage() {
  const [selectedId, setSelectedId] = useState(getSelectedDiaryId)
  const [expanded, setExpanded] = useState(true)
  const readerRef = useRef(null)
  const selected = diaries.find((diary) => diary.id === selectedId) || diaries[0]
  const diaryCount = String(diaries.length).padStart(2, '0')
  const mediaCount = diaries.reduce((count, diary) => count + diary.media.length + (diary.featuredWorks?.length || 0) + (diary.sections || []).reduce((sectionCount, section) => sectionCount + (section.media?.length || 0), 0), 0)
  const diaryYears = diaries.flatMap((diary) => diary.period.match(/\d{4}/g) || []).map(Number)

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedId(getSelectedDiaryId())
      setExpanded(true)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const selectDiary = (id) => {
    window.location.hash = `/diary?entry=${encodeURIComponent(id)}`
    setSelectedId(id)
    setExpanded(true)
    requestAnimationFrame(() => scrollToContent(readerRef.current))
  }

  const pauseOtherVideos = (event) => {
    event.currentTarget.querySelectorAll('video').forEach((video) => {
      if (video !== event.target) video.pause()
    })
  }

  return (
    <PageFrame icon={<BookOpen size={21} />} title="Xin的日志" subtitle="一个关于探索、创造与成长的记录" meta={`共 ${diaryCount} 篇日志`}>
      <div className="diary-stats-strip" aria-label="日志统计">
        <div><span>日志</span><b>{diaryCount}</b></div>
        <div><span>时间</span><b>{Math.min(...diaryYears)} → {Math.max(...diaryYears)}</b></div>
        <div><span>媒体</span><b>{String(mediaCount).padStart(2, '0')}</b></div>
      </div>

      <div className="diary-workspace">
        <aside className="diary-directory xp-window" aria-label="日志目录">
          <header className="xp-titlebar"><span>日志目录 // DIRECTORY</span><span>{diaryCount} FILES</span></header>
          <div className="diary-directory-list">
            {diaries.map((diary) => <button className={selected.id === diary.id ? 'is-active' : ''} key={diary.id} onClick={() => selectDiary(diary.id)} aria-current={selected.id === diary.id ? 'page' : undefined}><i>{diary.icon}</i><span><small>{diary.number}</small><b>{diary.title}</b><em>{diary.period || diary.type}</em></span><strong>›</strong></button>)}
          </div>
        </aside>

        <article ref={readerRef} className={`diary-reader xp-window ${expanded ? 'is-expanded' : ''}`} key={selected.id} onPlayCapture={pauseOtherVideos}>
          <header className="xp-titlebar"><span>{selected.number} // {selected.period || 'PROJECT ARCHIVE'}</span><div className="diary-meta"><span>{selected.icon} ACTIVE</span><span>TXT + MEDIA</span></div></header>
          <div className="diary-reader-head">
            <div className="diary-reader-title"><span>{selected.type}</span><h2>{selected.title}</h2>{selected.organization && <p>{selected.organization}</p>}{selected.period && <time><CalendarDays size={13} /> {selected.period}</time>}</div>
            <button className="chrome-button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} aria-controls="diary-reader-content">{expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />} {expanded ? '收起日志' : '打开日志'}</button>
          </div>
          <div id="diary-reader-content" hidden={!expanded}>
            {expanded && <>
            <p className="diary-summary">{selected.lead}</p>
            <DiaryMedia items={selected.media} title={selected.title} />
            <div className="diary-reader-body">
              <div className="diary-copy">
                {selected.paragraphs.map((paragraph, index) => <p key={`${selected.id}-${index}`}>{paragraph}</p>)}
              </div>
              {selected.sections?.map((section) => (
                <section className="diary-section" key={section.title}>
                  <h3>{section.title}</h3>
                  <div className="diary-copy">{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
                  {section.media && <DiaryMedia items={section.media} title={section.title} />}
                </section>
              ))}
              {selected.featuredWorks && (
                <section className="diary-featured-works">
                  <h3>代表视频</h3>
                  <div className="diary-work-list">
                    {selected.featuredWorks.map((work) => (
                      <article className="diary-work" key={work.src}>
                        <h4>{work.title}</h4>
                        <p>{work.description}</p>
                        <DiaryVideo item={work} title={work.title} />
                      </article>
                    ))}
                  </div>
                </section>
              )}
              {selected.achievement && <div className="diary-achievement"><Trophy size={20} /><span><small>ACHIEVEMENT UNLOCKED</small><b>{selected.achievement}</b></span></div>}
              {selected.links && <div className="diary-links">{selected.links.map((link) => <a className="chrome-button" href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>{link.label} <ExternalLink size={14} /></a>)}</div>}
              <section className="diary-unlocks">
                <header><Sparkles size={16} /><span><b>解锁能力</b><small>SKILL CACHE UPDATED</small></span></header>
                <div>{selected.skills.map((skill) => <span key={skill}>★ {skill}</span>)}</div>
              </section>
            </div>
            </>}
          </div>
        </article>
      </div>
    </PageFrame>
  )
}

function DiaryMedia({ items, title }) {
  const [failed, setFailed] = useState({})
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  if (!items.length) return null

  return (
    <>
      <div className={`diary-media ${items.length > 1 ? 'is-gallery' : ''}`}>
        {items.map((item, index) => {
          if (failed[index]) return <div className="diary-media-error" key={item.src}><ImageOff size={24} /><b>媒体缓存读取失败</b><span>{item.alt}</span></div>
          if (item.type === 'video') return <DiaryVideo item={item} title={title} key={item.src} />
          return (
            <figure className="diary-photo" key={item.src}>
              <button className="diary-photo-open" onClick={() => setSelectedPhoto(item)} aria-label={`放大查看${item.alt}`}>
                <ResponsiveImage src={item.src} alt={item.alt} onError={() => setFailed((value) => ({ ...value, [index]: true }))} />
              </button>
              <figcaption>{item.alt} · 点击查看大图</figcaption>
            </figure>
          )
        })}
      </div>
      {selectedPhoto && (
        <Modal className="status-memory-dialog" label={selectedPhoto.alt} onClose={() => setSelectedPhoto(null)}>
          <section className="status-memory-modal xp-window">
            <header className="xp-titlebar"><span>{title}</span><button className="icon-button" autoFocus onClick={() => setSelectedPhoto(null)} aria-label="关闭日志图片"><X size={15} /></button></header>
            <div className="status-memory-modal-body"><ZoomableImage src={selectedPhoto.src} alt={selectedPhoto.alt} /></div>
          </section>
        </Modal>
      )}
    </>
  )
}

function DiaryVideo({ item, title }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const mimeType = item.src.toLowerCase().endsWith('.m4v') ? 'video/x-m4v' : 'video/mp4'

  const play = async () => {
    try {
      setError('')
      await videoRef.current?.play()
    } catch {
      setError('视频暂时无法播放，请重试或打开原视频。')
    }
  }

  return (
    <figure className={`diary-video ${item.aspectRatio === '3 / 4' ? 'is-portrait' : ''}`}>
      <header><Film size={14} /><span>VIDEO CACHE // {title}</span><em>{playing ? 'PLAYING' : 'READY'}</em></header>
      <div><video ref={videoRef} controls playsInline preload="none" poster={getImageSource(item.poster)} style={{ aspectRatio: item.aspectRatio || '16 / 9' }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setError('视频暂时无法播放，请重试或打开原视频。')}><source src={item.src} type={mimeType} /></video>{!playing && <button onClick={play} aria-label={`播放${title}`}><Play size={24} fill="currentColor" /></button>}</div>
      {error && <p className="diary-video-error" role="status">{error} <a href={item.src} target="_blank" rel="noopener noreferrer">打开原视频</a></p>}
      <figcaption>{item.alt}</figcaption>
    </figure>
  )
}

export function MomentsPage({ onNavigate, statusLikes, onStatusLike }) {
  const [filter, setFilter] = useState('all')
  const [selectedMemory, setSelectedMemory] = useState(null)
  const visibleStatuses = useMemo(() => statusData.filter((item) => {
    if (filter === 'photos') return getStatusImages(item).length > 0
    if (filter === 'work') return item.category === 'work'
    if (filter === 'create') return item.category === 'create'
    return true
  }), [filter])
  const recordCount = String(statusData.length).padStart(2, '0')
  const recordYears = statusData.flatMap((status) => status.date.match(/\d{4}/g) || []).map(Number)

  return (
    <PageFrame icon={<Radio size={21} />} title="Xin的说说" subtitle="跑过的现场、做片的花絮，还有一些想记住的瞬间" meta={`${recordCount} 条记录`}>
      <div className="status-workspace">
        <aside className="status-archive xp-window" aria-label="说说档案索引">
          <header className="xp-titlebar"><span>档案索引</span><span>{recordCount} FILES</span></header>
          <div className="status-archive-body"><b>MEMORY DIRECTORY</b><p>去古城做问卷，去交大打比赛，跑片场，也在电脑前试些新东西。</p><div className="status-archive-tree"><span>{Math.min(...recordYears)} → {Math.max(...recordYears)}</span><i>├─ 调研与比赛</i><i>├─ 片场与直播</i><i>└─ 展会与做片</i></div></div>
        </aside>

        <section className="status-feed xp-window">
          <header className="xp-titlebar"><span>说说时间轴 // STATUS TIMELINE</span><div className="status-feed-meta"><span>{visibleStatuses.length.toString().padStart(2, '0')} RECORDS</span></div></header>
          <div className="status-filter-bar" role="toolbar" aria-label="说说筛选"><span>VIEW MODE</span><button className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')} aria-pressed={filter === 'all'}>全部记录</button><button className={filter === 'work' ? 'is-active' : ''} onClick={() => setFilter('work')} aria-pressed={filter === 'work'}>工作现场</button><button className={filter === 'create' ? 'is-active' : ''} onClick={() => setFilter('create')} aria-pressed={filter === 'create'}>做片花絮</button><button className={filter === 'photos' ? 'is-active' : ''} onClick={() => setFilter('photos')} aria-pressed={filter === 'photos'}>有图记录</button></div>
          <p className="status-interaction-note">点赞数与预设评论为空间氛围示例</p>
          <div className="status-timeline">{visibleStatuses.map((status) => <StatusEntry key={status.id} status={status} index={statusData.indexOf(status)} liked={Boolean(statusLikes[status.id])} onLike={() => onStatusLike(status.id)} onOpenMemory={setSelectedMemory} onNavigate={onNavigate} />)}</div>
          {!visibleStatuses.length && <div className="status-empty"><FolderHeart size={24} /><b>没有匹配的旧记录</b><span>换一个筛选方式，继续浏览空间缓存。</span></div>}
        </section>
      </div>

      {selectedMemory && <StatusMemoryModal key={selectedMemory.id} memory={selectedMemory} onClose={() => setSelectedMemory(null)} />}
    </PageFrame>
  )
}

function StatusEntry({ status, index, liked, onLike, onOpenMemory, onNavigate }) {
  const [expanded, setExpanded] = useState(true)
  const fileNumber = String(index + 1).padStart(3, '0')
  const photos = getStatusImages(status)

  return (
    <article className={`status-entry ${expanded ? 'is-open' : 'is-collapsed'}`}>
      <div className="status-entry-rail"><time>{status.date}</time>{status.dateBasis === 'period' && <small>经历期间</small>}<i aria-hidden="true">{status.moodIcon}</i><span aria-hidden="true" /></div>
      <div className="status-entry-window">
        <header className="status-entry-bar"><span>STATUS_{fileNumber}.TXT</span><div><b>{status.moodIcon} {status.mood}</b><small>ARCHIVED</small></div></header>
        <div className="status-entry-body">
          <div className="status-entry-author"><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" src={assets.profileAvatar} alt={profile.nickname} /><span><b>{profile.nickname}</b><small>{status.date} · FROM XIN'S SPACE</small></span><button className="status-collapse" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>{expanded ? '收起记录' : '打开记录'}</button></div>
          {expanded && <>
            <p className="status-entry-text">{status.text}</p>
            {photos.length > 0 && (
              <div className={`status-photo-grid ${photos.length > 1 ? 'has-multiple' : ''}`}>
                {photos.map((photo, photoIndex) => <StatusPhoto key={photo.src} photo={photo} onOpen={() => onOpenMemory({ ...status, image: photo.src, imageAlt: photo.alt, photos, photoIndex })} />)}
              </div>
            )}
            {status.location && <small className="status-entry-location"><MapPin size={12} /> {status.location}</small>}
            <footer className="status-entry-footer"><button className={liked ? 'is-liked' : ''} onClick={onLike} aria-pressed={liked}><Heart size={13} fill={liked ? 'currentColor' : 'none'} /> {liked ? '已赞' : '赞'} {(status.likes || 0) + Number(liked)}</button><span><MessageCircle size={13} /> 评论 {status.replies?.length || 0}</span>{status.diaryId && <button onClick={() => onNavigate('diary', status.diaryId)}>相关日志 <ArrowRight size={13} /></button>}<span>来自 XIN'S SPACE</span></footer>
            {status.replies?.length > 0 && <div className="status-replies" aria-label="说说评论">{status.replies.map((reply) => <p key={`${status.id}-${reply.author}`}><b>{reply.author}</b><span>{reply.text}</span></p>)}</div>}
          </>}
        </div>
      </div>
    </article>
  )
}

function StatusPhoto({ photo, onOpen }) {
  const [failed, setFailed] = useState(false)

  if (failed) return <div className="status-image-fallback"><ImageOff size={20} /><b>图片缓存读取失败</b><span>{photo.alt}</span></div>

  return (
    <button className="status-memory-photo" onClick={onOpen} aria-label={`查看${photo.alt}`}>
      <ResponsiveImage src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />
      <span>OPEN MEMORY // 查看大图</span>
    </button>
  )
}

function StatusMemoryModal({ memory, onClose }) {
  const [failed, setFailed] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(memory.photoIndex || 0)
  const photos = memory.photos || [{ src: memory.image, alt: memory.imageAlt }]
  const photo = photos[photoIndex]

  const changePhoto = (direction) => {
    setPhotoIndex((current) => (current + direction + photos.length) % photos.length)
    setFailed(false)
  }

  const handleKeyDown = (event) => {
    if (photos.length < 2 || event.target.closest('.is-zoomed')) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      changePhoto(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <Modal className="status-memory-dialog" label={`${memory.date} ${memory.mood}`} onClose={onClose} onKeyDown={handleKeyDown}>
      <section className="status-memory-modal xp-window">
        <header className="xp-titlebar"><span>MEMORY_FILE // {memory.date}</span><button className="icon-button" autoFocus onClick={onClose} aria-label="关闭旧文件"><X size={15} /></button></header>
        <div className="status-memory-modal-body">
          <div><small>{memory.moodIcon} {memory.mood}</small><h2>{memory.date}</h2><p>{photo.alt}</p></div>
          {failed ? <div className="status-image-fallback"><ImageOff size={23} /><b>文件读取失败</b><span>{photo.alt}</span></div> : <ZoomableImage key={photo.src} src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />}
          {photos.length > 1 && (
            <div className="image-page-navigation">
              <button className="window-link" onClick={() => changePhoto(-1)} aria-label="上一张照片"><ChevronLeft size={16} />上一张</button>
              <span>{photoIndex + 1} / {photos.length}</span>
              <button className="window-link" onClick={() => changePhoto(1)} aria-label="下一张照片">下一张<ChevronRight size={16} /></button>
            </div>
          )}
        </div>
      </section>
    </Modal>
  )
}

function getAlbumRoute() {
  const query = new URLSearchParams(window.location.hash.split('?')[1] || '')
  const folderId = query.get('folder')
  const folder = albums.find((album) => album.id === folderId)
  const type = folder?.type || (query.get('type') === 'image' ? 'image' : 'video')
  return { type, folderId: folder?.id || albums.find((album) => album.type === type).id }
}

export function AlbumsPage() {
  const [selection, setSelection] = useState(getAlbumRoute)
  const [viewer, setViewer] = useState(null)
  const browserRef = useRef(null)
  const folders = albums.filter((album) => album.type === selection.type)
  const selected = folders.find((album) => album.id === selection.folderId) || folders[0]
  const isVideo = selection.type === 'video'
  const workCount = folders.reduce((total, folder) => total + folder.files.length, 0)

  useEffect(() => {
    const handleHash = () => {
      setSelection(getAlbumRoute())
      setViewer(null)
    }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const openFolder = (folder) => {
    setSelection({ type: folder.type, folderId: folder.id })
    setViewer(null)
    window.location.hash = `/albums?type=${folder.type}&folder=${folder.id}`
    requestAnimationFrame(() => scrollToContent(browserRef.current))
  }

  return (
    <PageFrame icon={<Images size={21} />} title="Xin的相册" subtitle="视频、图文与视觉设计，把做过的作品放进文件夹" meta={`${albums.reduce((total, album) => total + album.files.length, 0)} 件作品`}>
      <div className="album-type-tabs" role="tablist" aria-label="作品类型">
        <button id="album-video-tab" role="tab" aria-selected={isVideo} aria-controls="album-type-panel" onClick={() => openFolder(albums.find((album) => album.type === 'video'))}><Film size={19} /> 视频 <span>{albums.filter((album) => album.type === 'video').reduce((total, album) => total + album.files.length, 0)}</span></button>
        <button id="album-image-tab" role="tab" aria-selected={!isVideo} aria-controls="album-type-panel" onClick={() => openFolder(albums.find((album) => album.type === 'image'))}><Images size={19} /> 图片 <span>{albums.filter((album) => album.type === 'image').reduce((total, album) => total + album.files.length, 0)}</span></button>
      </div>
      <div className="album-workspace" id="album-type-panel" role="tabpanel" aria-labelledby={isVideo ? 'album-video-tab' : 'album-image-tab'}>
        <aside className="album-folders xp-window" aria-label="作品文件夹">
          <header className="xp-titlebar"><span>{isVideo ? '视频' : '图片'} // FOLDERS</span><span>{folders.length} 个文件夹</span></header>
          <div className="album-folder-list">{folders.map((album) => <button className={selected.id === album.id ? 'is-active' : ''} key={album.id} onClick={() => openFolder(album)} aria-current={selected.id === album.id ? 'page' : undefined}><FolderOpen size={18} /><span><b>{album.title}</b><small>{album.english}</small><em>{album.files.length} 件作品</em></span><ChevronRight size={14} /></button>)}</div>
          <div className="album-folder-note"><span>XIN'S WORKS</span><b>{isVideo ? '视频' : '图片'} / {selected.title}</b><small>{folders.length} 个文件夹 · {workCount} 件作品</small></div>
        </aside>
        <section ref={browserRef} className="album-browser xp-window">
          <header className="xp-titlebar"><span>{selected.english}</span><div className="album-browser-meta"><span>{selected.files.length} WORKS</span></div></header>
          <div className="album-browser-head"><div><small>{isVideo ? '视频' : '图片'} / {selected.title}</small><h2>{selected.title}</h2><p>{selected.note}</p></div></div>
          <div className={`album-file-grid ${selected.id === 'logo-ip' ? 'is-logo-grid' : ''}`}>{selected.files.map((work, index) => <AlbumFileTile key={work.src} work={work} onOpen={() => setViewer({ album: selected, index })} />)}</div>
        </section>
      </div>
      {viewer && <AlbumWorkViewer album={viewer.album} index={viewer.index} onClose={() => setViewer(null)} onChange={(index) => setViewer((current) => ({ ...current, index }))} />}
    </PageFrame>
  )
}

function AlbumFileTile({ work, onOpen }) {
  const [failed, setFailed] = useState(false)
  const isVideo = work.type === 'video'

  return (
    <button className={`album-file-tile ${isVideo ? 'is-video' : ''}`} onClick={onOpen} aria-label={`${isVideo ? '播放' : '查看'}${work.name}`}>
      <span className="album-file-preview">
        {failed ? <span className="album-file-fallback"><ImageOff size={20} /><small>封面读取失败</small></span> : <ResponsiveImage sizes="(max-width: 720px) 45vw, 320px" src={work.poster || work.src} alt={work.name} onError={() => setFailed(true)} />}
        {isVideo && <span className="album-video-play"><Play size={24} fill="currentColor" /></span>}
        {work.images && <span className="album-page-count">{work.images.length} 张</span>}
      </span>
      <span className="album-file-caption"><b>{work.name}</b><small>{work.created}</small></span>
    </button>
  )
}

function AlbumWorkViewer({ album, index, onClose, onChange }) {
  const work = album.files[index]
  const [pageIndex, setPageIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const photos = work.images || [{ src: work.src, alt: work.name }]
  const photo = photos[pageIndex] || photos[0]
  const isVideo = work.type === 'video'

  useEffect(() => {
    setPageIndex(0)
    setFailed(false)
  }, [work.src])

  useEffect(() => {
    setFailed(false)
  }, [photo.src])

  const changeWork = (direction) => onChange((index + direction + album.files.length) % album.files.length)
  const changePage = (direction) => setPageIndex((current) => (current + direction + photos.length) % photos.length)
  const handleKeyDown = (event) => {
    if (isVideo || event.target.closest('.is-zoomed')) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      const direction = event.key === 'ArrowLeft' ? -1 : 1
      if (photos.length > 1) changePage(direction)
      else changeWork(direction)
    }
  }

  return (
    <Modal className="album-viewer-dialog" label={`${album.title} · ${work.name}`} onClose={onClose} onKeyDown={handleKeyDown}>
      <section className="album-viewer xp-window">
        <header className="xp-titlebar"><span>{isVideo ? 'VIDEO_PLAYER' : 'IMAGE_VIEWER'}.EXE // {album.title}</span><button className="icon-button" autoFocus onClick={onClose} aria-label="关闭作品查看器"><X size={15} /></button></header>
        <div className="album-viewer-body">
          <div className="album-viewer-stage">
            {isVideo ? <DiaryVideo key={work.src} item={{ ...work, alt: work.name }} title={work.name} /> : failed ? <div className="album-file-fallback album-viewer-error"><ImageOff size={30} /><b>图片读取失败</b></div> : <ZoomableImage key={photo.src} src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />}
            {!isVideo && photos.length > 1 && <div className="album-viewer-controls"><button className="icon-button" onClick={() => changePage(-1)} aria-label="上一张图片"><ChevronLeft size={16} /></button><span>{pageIndex + 1} / {photos.length}</span><button className="icon-button" onClick={() => changePage(1)} aria-label="下一张图片"><ChevronRight size={16} /></button></div>}
          </div>
          <aside className="album-viewer-info">
            <span className="album-viewer-label">WORK INFORMATION</span>
            <h2>{work.name}</h2>
            <dl><div><dt>文件夹</dt><dd>{album.title}</dd></div><div><dt>时间</dt><dd>{work.created}</dd></div><div><dt>参与内容</dt><dd>{work.role}</dd></div></dl>
            <p>{work.note}</p>
            <div className="album-work-navigation"><button className="window-link" onClick={() => changeWork(-1)}><ChevronLeft size={14} /> 上一件作品</button><span>{index + 1} / {album.files.length}</span><button className="window-link" onClick={() => changeWork(1)}>下一件作品 <ChevronRight size={14} /></button></div>
          </aside>
        </div>
      </section>
    </Modal>
  )
}

export function GuestbookPage() {
  const [messages, setMessages] = useState(() => {
    try { return [...guestMessages, ...JSON.parse(localStorage.getItem('xin-guestbook') || '[]')] } catch { return guestMessages }
  })
  const [name, setName] = useState('神秘访客')
  const [text, setText] = useState('')
  const [saveStatus, setSaveStatus] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (!text.trim()) return
    const message = { name: name.trim() || '神秘访客', time: '刚刚', text: text.trim() }
    const localMessages = [message, ...messages.filter((item) => !guestMessages.includes(item))]
    try {
      localStorage.setItem('xin-guestbook', JSON.stringify(localMessages.slice(0, 12)))
    } catch {
      setSaveStatus('当前浏览器暂时无法保存，内容已保留在输入框中，可复制后通过邮箱联系。')
      return
    }
    setMessages((current) => [message, ...current])
    setText('')
    setSaveStatus('留言已保存在当前浏览器里啦～如果想让我也看到，欢迎通过邮件发给我。')
  }

  return (
    <PageFrame icon={<MessageCircle size={21} />} title="Xin的留言" subtitle="路过我的数字世界，留下一句话再走吧" meta={`${messages.length} 条留言`}>
      <div className="guestbook-layout">
        <Window title="写新留言" meta="NEW MESSAGE" className="message-form-window">
          <div className="guestbook-notice"><p>欢迎留下逛空间时的小感想～留言会保存在当前浏览器里，只有你自己能看到。想和我交流，也欢迎发邮件给我。</p><a className="window-link" href="mailto:2693569992@qq.com"><Send size={14} /> 邮件联系 Xin</a></div>
          <form className="message-form" onSubmit={submit}><label>你的空间昵称<input value={name} maxLength={20} onChange={(event) => setName(event.target.value)} /></label><label>想对 Xin 说<textarea value={text} maxLength={160} onChange={(event) => setText(event.target.value)} placeholder="写下此刻的互联网心情..." /></label><button className="chrome-button chrome-button-primary" type="submit"><Send size={15} /> 发表留言</button></form>
          <p className="guestbook-save-status" role="status">{saveStatus}</p>
        </Window>
        <Window title="访客留言" meta="MESSAGE WALL" className="message-wall">
          {messages.map((message, index) => <article className="guest-message" key={`${message.name}-${index}`}><i>{String(index + 1).padStart(2, '0')}</i><div><header><b>{message.name}</b><time>{message.time}</time></header><p>{message.text}</p><footer>来自空间留言板</footer></div></article>)}
        </Window>
      </div>
    </PageFrame>
  )
}

export function MusicPage({ onStartMusic, playing }) {
  return (
    <PageFrame icon={<Music2 size={21} />} title="Xin的音乐" subtitle="有些歌一响起，就自动回到那个会认真写空间日志的年代" meta={playing ? '正在播放' : '等待播放'}>
      <section className="music-page-scene">
        <div className={`large-disc ${playing ? 'is-playing' : ''}`}><i /><span>XIN<br />2008</span></div>
        <div className="music-page-copy"><p className="eyebrow">NOW PLAYING / LOCAL AUDIO</p><h2>玫瑰花的葬礼</h2><p>许嵩 · 来自本地素材文件。音乐不会自动播放；点击进入空间或下方按钮后开始，并在页面切换时持续播放。</p><button className="chrome-button chrome-button-primary" onClick={onStartMusic}><Music2 size={16} /> {playing ? '音乐正在播放' : '启动空间音乐'}</button></div>
        <div className="equalizer" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} style={{ '--bar': `${20 + ((index * 23) % 70)}%` }} />)}</div>
      </section>
    </PageFrame>
  )
}

export function ProfilePage({ onNavigate }) {
  const [personaOpen, setPersonaOpen] = useState(false)
  const [expandedLog, setExpandedLog] = useState(profileExperiences[0].title)

  return (
    <PageFrame icon={<UserRound size={21} />} title="Xin的档案" subtitle="从像素时代走到生成时代，寻找自己的表达坐标" meta="DIGITAL IDENTITY">
      <div className="profile-identity-grid">
        <Window title="ROLE DISPLAY" meta="XIN.EXE // ONLINE" className="profile-role-window">
          <div className="profile-role-visual"><button className="profile-avatar profile-avatar-button" onClick={() => setPersonaOpen((value) => !value)} aria-label="查看 Xin.exe 角色介绍" aria-expanded={personaOpen}><ResponsiveImage sizes="(max-width: 720px) 50vw, 300px" src={assets.profileAvatar} alt="贾新鑫数字身份头像" /><span>ONLINE</span></button></div>
          <div className="profile-role-id"><div><b>Xin.exe</b><span>{profile.level}</span></div><em>● ONLINE</em></div>
          <div className="profile-role-meta"><span>主人<b>贾新鑫</b></span><span>身份<b>AIGC内容创作者 / 新媒体运营方向</b></span><span>任务<b>探索AI与文化内容的新表达</b></span></div>
          {personaOpen && <div className="profile-persona-note"><b>数字分身已连接</b><span>桌宠 Xin.exe 正在空间中陪伴浏览，负责把文化观察、内容现场与AI实验，转换成可以继续探索的创意碎片。</span></div>}
          <p className="profile-role-copy">做过文旅调研、小红书与直播运营，也在探索 AIGC 影像和 AI 协作开发。</p>
        </Window>

        <Window title="角色档案" meta="QQ PROFILE CARD" className="profile-facts-window">
          <div className="profile-facts-grid">
            <div><span>昵称</span><b>{profile.nickname}</b></div>
            <div><span>姓名</span><b>{profile.name}</b></div>
            <div><span>电话</span><b>17335073987</b></div>
            <div><span>邮箱</span><b><a href="mailto:2693569992@qq.com">2693569992@qq.com</a></b></div>
            <div className="profile-fact-wide"><span>身份标签</span><div className="identity-tags">{profile.identity.map((item) => <em key={item}>{item}</em>)}</div></div>
            <div className="profile-fact-wide"><span>当前状态</span><b className="online-text">ONLINE / 正在探索AI与文化内容创新</b></div>
          </div>
          <blockquote className="profile-motto">“探索文化、内容与AI之间的新连接。”</blockquote>
        </Window>

      </div>

      <div className="profile-archives-grid">
        <Window title="成长轨迹" meta="EDUCATION // CHARACTER ORIGIN" className="profile-education-window">
          <div className="profile-education-list">{profileEducation.map((item) => <article key={item.school}><div className="profile-education-icon"><GraduationCap size={16} /></div><div><time>{item.period}</time><h3>{item.school}</h3><p>{item.program}</p></div></article>)}</div>
          <div className="profile-direction"><span>方向缓存</span><b>文化旅游 / 用户研究 / 项目策划 / 内容传播</b></div>
        </Window>

        <Window title="冒险日志" meta="EXPERIENCE // GROWTH RECORD" className="profile-experience-window">
          <div className="profile-log-list">
            {profileExperiences.map((item, index) => {
              const expanded = expandedLog === item.title
              const detailId = `profile-experience-${index}`

              return (
                <article className={`profile-log-entry ${expanded ? 'is-open' : ''}`} key={item.title}>
                  <button className="profile-log-toggle" onClick={() => setExpandedLog(expanded ? '' : item.title)} aria-expanded={expanded} aria-controls={detailId}>
                    <span className="profile-log-icon" aria-hidden="true">{item.icon}</span>
                    <span className="profile-log-main">
                      <time>{item.period}</time>
                      <b>{item.starred && <span className="profile-log-star" aria-hidden="true">★</span>}{item.title}</b>
                      <small>{item.keywords}</small>
                    </span>
                    {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                  <div className="profile-log-detail" id={detailId} hidden={!expanded}>
                    <p>{item.detail}</p>
                    {item.diaryId && <button className="window-link" onClick={() => onNavigate('diary', item.diaryId)}>查看相关日志 <ArrowRight size={14} /></button>}
                  </div>
                </article>
              )
            })}
          </div>
          <button className="window-link" onClick={() => onNavigate('diary')}><BookOpen size={14} /> 打开日志目录</button>
        </Window>

        <Window title="能力雷达" meta="SKILL RADAR // ACTIVE NODES" className="profile-skills-window">
          <SkillRadar skills={profileSkills} compact />
        </Window>

        <Window title="工具背包" meta="TOOL BOX // EQUIPMENT" className="profile-tools-window">
          <div className="profile-tool-groups">
            {profileTools.map((group) => (
              <div className="profile-tool-group" key={group.label}>
                <h3><PackageOpen size={14} /> {group.label}</h3>
                <div>{group.items.map((tool) => <span key={tool}>{tool}</span>)}<small className="profile-tool-suffix">等</small></div>
              </div>
            ))}
          </div>
        </Window>

        <Window title="荣誉成就" meta="ACHIEVEMENT // UNLOCKED" className="profile-achievement-window">
          <article className="profile-honor-project">
            <div className="profile-achievement">
              <span className="profile-achievement-badge"><Trophy size={25} /></span>
              <span><b>国家级银奖</b><small>中国国际大学生创新大赛</small></span>
              <Award size={16} />
            </div>
            <div className="profile-honor-copy">
              <h3>文工智联</h3>
              <p className="profile-honor-title">AIGC 传统文化纹样创新与文创产品开发</p>
              <div className="profile-honor-meta"><time>2023.09—2024.10</time><span>项目负责人</span></div>
              <p>负责项目策划、视觉方案设计与成果展示，从山西古建筑、剪纸等传统文化资源中提取视觉元素，运用 AI 生成纹样，并应用于定制化雕刻文创产品开发。</p>
              <p>参与对接非遗传承人、文创及雕刻企业、旅游景区和文旅局等相关方。</p>
              <button className="window-link" onClick={() => onNavigate('diary', 'log-03')}>查看项目日志 <ArrowRight size={14} /></button>
            </div>
          </article>
        </Window>

      </div>
    </PageFrame>
  )
}

function Skill({ name, value }) {
  return <div className="skill-line"><span><b>{name}</b><em>{value}</em></span><i><em style={{ width: value }} /></i></div>
}

function SkillRadar({ skills, compact = false }) {
  const center = { x: 160, y: 130 }
  const radius = 78
  const angleStep = (Math.PI * 2) / skills.length
  const pointAt = (value, index) => {
    const angle = -Math.PI / 2 + index * angleStep
    const distance = radius * (value / 5)
    return { x: center.x + Math.cos(angle) * distance, y: center.y + Math.sin(angle) * distance }
  }
  const pointString = (value) => skills.map((skill, index) => { const point = pointAt(value, index); return `${point.x},${point.y}` }).join(' ')
  const skillPoints = skills.map((skill, index) => pointAt(skill.score, index))

  return <div className={`profile-radar ${compact ? 'is-compact' : ''}`}><svg viewBox="0 0 320 260" role="img" aria-label="能力雷达图"><polygon points={pointString(5)} /><polygon points={pointString(3.75)} /><polygon points={pointString(2.5)} /><polygon points={pointString(1.25)} />{skills.map((skill, index) => { const point = pointAt(5, index); return <line key={`${skill.name}-axis`} x1={center.x} y1={center.y} x2={point.x} y2={point.y} /> })}<polygon className="profile-radar-value" points={skillPoints.map((point) => `${point.x},${point.y}`).join(' ')} />{skills.map((skill, index) => { const point = pointAt(5.65, index); return <text key={skill.name} x={point.x} y={point.y} textAnchor={point.x < center.x - 5 ? 'end' : point.x > center.x + 5 ? 'start' : 'middle'}>{skill.name}</text> })}</svg><div className="profile-radar-legend">{skills.map((skill) => <span key={skill.name}><b>{skill.name}</b><em>{skill.score.toFixed(1)} / 5</em></span>)}</div></div>
}

function PageFrame({ icon, title, subtitle, meta, children }) {
  return (
    <main className="inner-page">
      <header className="page-heading"><div className="page-heading-icon">{icon}</div><div><p>★ XIN'S SPACE ★</p><h1>{title}</h1><span>{subtitle}</span></div><b>{meta}</b></header>
      {children}
    </main>
  )
}
