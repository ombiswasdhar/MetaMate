import React, { useState } from 'react';
import { 
  Flame, 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  PlusCircle, 
  Search, 
  Tag, 
  User, 
  Clock, 
  X,
  Check
} from 'lucide-react';

export default function HotSpotView({ currentUser }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newPostModalOpen, setNewPostModalOpen] = useState(false);

  const [posts, setPosts] = useState([
    {
      id: 'post-1',
      author: 'Prof. Vikram Sawant',
      authorRole: 'Sociology Professor, Columbia Univ',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      timeAgo: '3 hours ago',
      category: 'Scholarships & Higher Ed',
      title: 'How to write a winning Statement of Purpose (SOP) for Oxford, Cambridge & Columbia',
      content: 'Over the last 5 years, I have reviewed over 200 scholarship applications from Dalit-Bahujan scholars. The biggest differentiator is demonstrating how your lived experience informs your academic research questions. Here are the top 5 mistakes to avoid in your essays...',
      upvotes: 248,
      repliesCount: 42,
      isUpvoted: false,
      tags: ['Scholarships', 'HigherEd', 'Abroad', 'Admissions']
    },
    {
      id: 'post-2',
      author: 'Anand Gaikwad',
      authorRole: 'Staff Software Engineer, Google',
      authorAvatar: '/cloned-site/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      timeAgo: '6 hours ago',
      category: 'Tech & Careers',
      title: 'Breaking down System Design Interviews: Microservices, Distributed Caching & Event Queues',
      content: 'For first-generation software engineers, System Design rounds can feel intimidating because university curricula rarely cover real-world high-scale distributed systems. In this thread, I am sharing a curated, free roadmap from fundamentals to L6/Staff level interview prep.',
      upvotes: 382,
      repliesCount: 68,
      isUpvoted: true,
      tags: ['SystemDesign', 'DistributedSystems', 'Coding', 'Careers']
    },
    {
      id: 'post-3',
      author: 'Adv. Prachi Thorat',
      authorRole: 'Constitutional Lawyer, High Court',
      authorAvatar: '/cloned-site/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      timeAgo: '1 day ago',
      category: 'Law & Constitution',
      title: 'Analysis of recent Supreme Court rulings on sub-classification & affirmative action',
      content: 'A detailed legal analysis of the constitutional doctrines involved in recent reservation benchmarks, creamy layer principles, and how young advocates can prepare compelling public interest litigations (PILs) backed by empirical demographic data.',
      upvotes: 195,
      repliesCount: 31,
      isUpvoted: false,
      tags: ['Law', 'Constitution', 'AffirmativeAction', 'PIL']
    },
    {
      id: 'post-4',
      author: 'Dr. Pallavi Kamble',
      authorRole: 'Consultant Neurologist, Apollo Hospitals',
      authorAvatar: '/cloned-site/static/media/about2.0a1a4666c800af9af558.png',
      timeAgo: '2 days ago',
      category: 'Healthcare',
      title: 'Organizing rural stroke awareness & preventive screening camps: Toolkit & Volunteer Call',
      content: 'Early detection of hypertension and diabetes is the most effective way to prevent debilitating neurological events in underserved rural communities. We are assembling a team of medical students, nurses, and volunteers for upcoming weekend camps.',
      upvotes: 164,
      repliesCount: 27,
      isUpvoted: false,
      tags: ['Healthcare', 'PublicHealth', 'Volunteering', 'RuralCare']
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Tech & Careers');

  const toggleUpvote = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      return {
        ...p,
        isUpvoted: !p.isUpvoted,
        upvotes: p.isUpvoted ? p.upvotes - 1 : p.upvotes + 1
      };
    }));
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost = {
      id: `post-${Date.now()}`,
      author: `${currentUser?.firstname || 'Dr. Siddharth'} ${currentUser?.lastname || 'Kamble'}`,
      authorRole: currentUser?.profession || 'Community Member',
      authorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      timeAgo: 'Just now',
      category: newCategory,
      title: newTitle.trim(),
      content: newContent.trim(),
      upvotes: 1,
      repliesCount: 0,
      isUpvoted: true,
      tags: [newCategory.replace(/\s+/g, '')]
    };

    setPosts([newPost, ...posts]);
    setNewTitle('');
    setNewContent('');
    setNewPostModalOpen(false);
  };

  const filteredPosts = posts.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div 
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #c2410c, #ea580c, #f97316)'
        }}
      >
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-orange-100 border border-white/20">
            <Flame size={14} className="text-amber-200 fill-amber-200" />
            MettaMate HotSpot
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Community Discussions, Insights & Knowledge Exchange
          </h1>
          <p className="text-xs sm:text-sm text-orange-100/90 leading-relaxed">
            Ask questions, share scholarly research, debate public policy, discuss tech careers, and collaborate on grassroots social impact initiatives.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setNewPostModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-orange-950 hover:bg-orange-50 shadow-md transition-all"
            >
              <PlusCircle size={15} />
              <span>Start a Discussion</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions by topic, keyword, or author..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Discussions' },
              { id: 'Tech & Careers', label: 'Tech & Careers' },
              { id: 'Scholarships & Higher Ed', label: 'Scholarships & Abroad' },
              { id: 'Law & Constitution', label: 'Law & Constitution' },
              { id: 'Healthcare', label: 'Healthcare' }
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === c.id
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts Stream */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all space-y-3"
          >
            {/* Author Meta */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.author}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/20"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                    {post.author}
                  </h4>
                  <p className="text-[11px] text-slate-500">{post.authorRole}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-right">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                  {post.category}
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  {post.timeAgo}
                </span>
              </div>
            </div>

            {/* Post Title & Content */}
            <div className="space-y-1.5 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug hover:text-orange-600 cursor-pointer transition-colors">
                {post.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {post.content}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {post.tags.map((t, idx) => (
                <span key={idx} className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  #{t}
                </span>
              ))}
            </div>

            {/* Actions: Upvote, Replies, Share */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleUpvote(post.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                    post.isUpvoted
                      ? 'bg-orange-50 text-orange-600 border border-orange-200'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <ThumbsUp size={14} className={post.isUpvoted ? 'fill-orange-500' : ''} />
                  <span>{post.upvotes} Upvotes</span>
                </button>

                <button
                  onClick={() => alert(`Opening ${post.repliesCount} replies for: "${post.title}"`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <MessageSquare size={14} />
                  <span>{post.repliesCount} Replies</span>
                </button>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin + '#' + post.id);
                  alert('Discussion link copied to clipboard!');
                }}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                title="Share discussion"
              >
                <Share2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Post Modal */}
      {newPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl p-6 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Start a New Community Discussion
              </h3>
              <button onClick={() => setNewPostModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Category Track</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-semibold focus:outline-none"
                >
                  <option value="Tech & Careers">Tech & Careers</option>
                  <option value="Scholarships & Higher Ed">Scholarships & Higher Ed</option>
                  <option value="Law & Constitution">Law & Constitution</option>
                  <option value="Healthcare">Healthcare & Medicine</option>
                  <option value="General Discussion">General Discussion</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Discussion Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Tips on applying for DAAD scholarship in Germany..."
                  required
                  className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Description / Question</label>
                <textarea
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Provide context, ask specific questions, or share helpful resources..."
                  required
                  className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setNewPostModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-sm"
                >
                  Publish Discussion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

