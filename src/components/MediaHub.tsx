import { useState } from 'react';
import { Play, Newspaper, Calendar, Sparkles, Film, ArrowUpRight } from 'lucide-react';
import { BlogPost } from '../types';

export default function MediaHub() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'blog' | 'news' | 'announcement'>('all');

  const mediaPosts: BlogPost[] = [
    {
      id: 'post-1',
      title: 'Zainabiyah Mobile Medical Clinics Dispatched to Dearborn Suburbs',
      category: 'news',
      date: 'June 28, 2026',
      summary: 'Our newly acquired medical camper van is fully equipped to offer free diabetic, checkup, and blood pressure screenings to elderly community members.',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'post-2',
      title: 'The Philosophy of Sadaqah & Social Welfare in Shia Theology',
      category: 'blog',
      date: 'June 15, 2026',
      summary: 'Exploring how the teachings of Nahj al-Balagha and Imam Sajjad (A.S.) lay the structural foundation for modern community safety nets and micro-finance.',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1544640808-32ca72ac7f37?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'post-3',
      title: 'Annual Ramadan Food Parcel Campaign Successfully Reaches 2,500 Families',
      category: 'announcement',
      date: 'May 10, 2026',
      summary: 'Thanks to your generous contributions, families in war-torn provinces received monthly staple supply hampers containing rice, flour, oil, tea, and dates.',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'post-4',
      title: 'Imam Sadiq IT Laboratory Expansion Completed in Karbala school',
      category: 'news',
      date: 'April 22, 2026',
      summary: 'We have installed 45 brand new Chromebooks and initiated the Python and scratch programming workshops for senior orphans in the academy.',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const videos = [
    {
      id: 'vid-1',
      title: 'Noor Al Masoomeen: A Decade of Trust & Healthcare Service',
      duration: '5:42',
      speaker: 'Resident Scholar Office',
      youtubeUrl: '#',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'vid-2',
      title: 'How Khums Empowers Underserved Shia Communities Globally',
      duration: '12:15',
      speaker: 'Sheikh Kumail Abbasi',
      youtubeUrl: '#',
      thumbnail: 'https://images.unsplash.com/photo-1544640808-32ca72ac7f37?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'vid-3',
      title: 'Najaf Orphan Care Center: Daily Life and Moral Education',
      duration: '8:30',
      speaker: 'Welfare Operations Director',
      youtubeUrl: '#',
      thumbnail: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const filteredPosts = activeCategory === 'all'
    ? mediaPosts
    : mediaPosts.filter(p => p.category === activeCategory);

  return (
    <section id="media" className="py-20 bg-stone-50/50 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 font-serif font-bold text-sm tracking-widest uppercase">
            Advocacy & Documentation
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-stone-900 mt-2">
            Media Hub, Blogs & News
          </h2>
          <p className="mt-4 text-stone-600 font-sans">
            Stay up to date with our structural field distributions, theological insights, and educational progress reports.
          </p>
        </div>

        {/* Categories Controller */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Updates' },
            { id: 'news', label: 'Field News' },
            { id: 'blog', label: 'Theological Blogs' },
            { id: 'announcement', label: 'Announcements' }
          ].map((cat) => (
            <button
              key={cat.id}
              id={`media-filter-${cat.id}`}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs font-bold border transition ${
                activeCategory === cat.id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/10'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Blogs / News Grid */}
        <div id="blogs-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              id={`blog-card-${post.id}`}
              className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between text-left"
            >
              <div>
                <div className="relative h-44 w-full bg-stone-100 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs border border-stone-100 rounded-lg px-2.5 py-0.5 text-[9px] font-sans font-black text-emerald-800 uppercase tracking-wider">
                    {post.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center text-stone-400 text-[10px] font-sans font-bold uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {post.date}
                  </div>
                  <h4 className="text-sm md:text-base font-serif font-bold text-stone-950 line-clamp-2 leading-tight">
                    {post.title}
                  </h4>
                  <p className="text-xs text-stone-500 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button className="text-xs font-sans font-bold text-emerald-700 hover:text-emerald-900 transition flex items-center space-x-1.5">
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Video Gallery */}
        <div id="video-gallery" className="pt-12 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 text-left">
            <div>
              <h3 className="text-xl md:text-2xl font-serif font-black text-stone-950 flex items-center">
                <Film className="w-5.5 h-5.5 text-emerald-700 mr-2" />
                Featured Broadcasts & Videos
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Visual diaries showcasing our clinical deployments, Shia counseling lectures, and transparent impact auditing.
              </p>
            </div>
            <button className="px-5 py-2.5 bg-stone-900 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition">
              View All Videos
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((vid, idx) => (
              <div
                key={vid.id}
                id={`video-card-${vid.id}`}
                className="bg-white border border-stone-200/80 rounded-3xl p-4 shadow-xs hover:shadow-lg transition text-left"
              >
                <div className="relative aspect-video rounded-2xl bg-stone-100 overflow-hidden mb-4 group">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-3xs flex items-center justify-center">
                    <button className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-amber-300 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                      <Play className="w-5 h-5 fill-amber-300 ml-0.5" />
                    </button>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-stone-950/80 backdrop-blur-sm text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                    {vid.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs md:text-sm font-serif font-bold text-stone-900 line-clamp-1 leading-tight">
                    {vid.title}
                  </h4>
                  <p className="text-[10px] text-emerald-700 font-sans font-bold tracking-wide uppercase">
                    By: {vid.speaker}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
