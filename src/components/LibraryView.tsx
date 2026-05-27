import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FolderOpen, Search, UploadCloud, FileText, Calendar, Plus, Trash2, ArrowRight, Eye, Sparkles, Filter, Tag } from 'lucide-react';
import { DocumentItem } from '../types';

interface LibraryViewProps {
  documents: DocumentItem[];
  onAddDocument: (doc: DocumentItem) => void;
  onDeleteDocument: (id: string) => void;
  onOpenPDFWorkspace: () => void;
}

export default function LibraryView({
  documents,
  onAddDocument,
  onDeleteDocument,
  onOpenPDFWorkspace
}: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedDocId, setSelectedDocId] = useState<string | null>('doc-1');

  // Interactive Upload form states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uTitle, setUTitle] = useState('');
  const [uSubject, setUSubject] = useState('Artificial Intelligence');
  const [uPages, setUPages] = useState(12);
  const [uSize, setUSize] = useState('2.4 MB');
  const [uTags, setUTags] = useState('Neural Networks');

  // Filter & Search calculations
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSubject = selectedSubject === 'All' ? true : doc.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // Handle addition of custom upload elements
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uTitle) return;

    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: uTitle,
      subject: uSubject,
      pages: Number(uPages),
      uploadedAt: 'Just Now',
      size: uSize,
      tags: uTags.split(',').map((t) => t.trim()).filter(Boolean),
      thumbnailColor: 'from-amber-400 to-orange-600',
      summary: `Synthesized AI summary report for "${uTitle}". Grounded concepts mapped automatically onto vocabulary nodes and recall study cards.`,
      notes: [
        'An introductory overview node for core conceptualization.',
        'Initial vocabulary keywords identified by high-frequency vector clusters.'
      ]
    };

    onAddDocument(newDoc);
    setSelectedDocId(newDoc.id);

    // Reset fields
    setUTitle('');
    setUTags('');
    setShowUploadModal(false);
  };

  // Find currently selected document detail
  const activeDoc = documents.find((doc) => doc.id === selectedDocId) || documents[0];

  const subjects = ['All', 'Artificial Intelligence', 'Biology & Biochemistry', 'Computer Science', 'Physics & Engineering'];

  return (
    <div className="space-y-6 pb-12 font-sans">
      
      {/* Search Header Container */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
            Smart Documents Library
          </h1>
          <p className="text-xs text-slate-450 leading-normal">
            Manage your textbooks, lecture slides, papers or transcripts here.
          </p>
        </div>

        {/* Action Button: Trigger add mock modal */}
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-brand-500/20 transition-all flex items-center gap-2 cursor-pointer self-start md:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Study Material</span>
        </button>
      </div>

      {/* Grid: Main documents vs Details visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Search list & grid (7 grid cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filter, Search navigation segment */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-2xs">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by book name, subject, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-brand-500 rounded-xl text-xs outline-none transition-all"
              />
            </div>

            {/* Subject Filters chip row */}
            <div className="flex flex-wrap gap-1.5 pt-1.5 overflow-x-auto">
              <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0 self-center mr-1">Filter by subject:</span>
              {subjects.map((subj) => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    selectedSubject === subj
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>

          {/* Documents Cards List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => {
              const isActive = doc.id === selectedDocId;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`border text-left p-5 rounded-3xl cursor-pointer transition-all flex flex-col justify-between group bg-white ${
                    isActive
                      ? 'border-brand-500 shadow-md ring-1 ring-brand-500'
                      : 'border-slate-250 hover:border-slate-350 hover:shadow-2xs'
                  }`}
                >
                  <div className="space-y-3">
                    <div className={`p-3 bg-gradient-to-br ${doc.thumbnailColor} text-white rounded-2xl w-fit shadow-xs shrink-0`}>
                      <FileText className="w-5 h-5" />
                    </div>

                    <div>
                      <span className="text-[9px] font-black uppercase text-brand-600 font-display block leading-none">{doc.subject}</span>
                      <h4 className="font-display font-extrabold text-sm text-slate-900 mt-1 line-clamp-2 leading-snug">
                        {doc.title}
                      </h4>
                    </div>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-450 font-medium">
                    <div className="flex items-center gap-1">
                      <span>{doc.pages} pages</span>
                      <span>&bull;</span>
                      <span>{doc.size}</span>
                    </div>
                    <span className="text-brand-600 group-hover:translate-x-0.5 transition-transform font-bold flex items-center gap-0.5">
                      Details &rsaquo;
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredDocs.length === 0 && (
              <div className="col-span-2 text-center p-12 bg-white rounded-3xl border border-dashed border-slate-200 text-slate-400">
                <FolderOpen className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold">No materials matched your filters.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSubject('All');
                  }}
                  className="mt-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-xl text-[10px] font-bold"
                >
                  Reset Library Filters
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Active Document Metadata Detail Viewer (5 Grid cols) */}
        {activeDoc && (
          <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-6 text-left">
            <div>
              <span className="text-[10px] font-black tracking-wider uppercase text-slate-400 font-display">SELECTED MATERIAL INFORMATION</span>
              <div className="flex gap-4 items-start mt-3">
                <div className={`p-4 bg-gradient-to-br ${activeDoc.thumbnailColor} text-white rounded-2xl shadow-md`}>
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-slate-900 leading-snug">{activeDoc.title}</h3>
                  <p className="text-xs font-bold text-brand-600 mt-1">{activeDoc.subject}</p>
                </div>
              </div>
            </div>

            {/* Meta Tags row */}
            <div className="space-y-1.5 border-t border-b border-slate-100 py-4">
              <div className="flex items-center gap-1.5 text-slate-500 font-sans text-xs">
                <Calendar className="w-4 h-4" />
                <span>Uploaded: <strong className="text-slate-800">{activeDoc.uploadedAt}</strong></span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeDoc.tags.map((tg, i) => (
                  <span key={i} className="px-2.5 py-0.5 bg-slate-100 text-slate-650 rounded-md text-[9px] font-bold font-sans flex items-center gap-0.5">
                    <Tag className="w-2.5 h-2.5 text-slate-400" />
                    {tg}
                  </span>
                ))}
              </div>
            </div>

            {/* Smart Generated AI Summaries */}
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-widest text-brand-650 bg-brand-50 px-2 py-0.5 rounded uppercase font-display inline-block">
                Predictive AI Synced Summary
              </span>
              <p className="text-xs text-slate-650 leading-relaxed font-sans mt-1.5">
                {activeDoc.summary}
              </p>
            </div>

            {/* Core Chapters Bullet details */}
            {activeDoc.notes && (
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-800 font-display">Identified Subject Milestones:</h5>
                <ul className="space-y-2 text-xs text-slate-650 list-inside list-disc font-sans leading-relaxed">
                  {activeDoc.notes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Large trigger block */}
            <div className="pt-4 space-y-2">
              <button
                onClick={onOpenPDFWorkspace}
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>Open Active Reading Copilot Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onDeleteDocument(activeDoc.id)}
                className="w-full py-3 hover:bg-red-50 text-red-650 font-semibold text-[11px] rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer border border-transparent hover:border-red-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Discard Document from Library
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Upload Document form Modal (Simple inline panel for safety) */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 selection:bg-brand-500 selection:text-white">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-2xl space-y-4 text-left"
          >
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-brand-600" />
                <h3 className="font-display font-bold text-base text-slate-900">Upload New Material</h3>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1 hover:bg-slate-100 rounded text-slate-400 font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-750">Document Name / Textbook Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advanced Quantum Computing v2"
                  value={uTitle}
                  onChange={(e) => setUTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 outline-none rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-750">Subject Category</label>
                <select
                  value={uSubject}
                  onChange={(e) => setUSubject(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl"
                >
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Biology & Biochemistry">Biology & Biochemistry</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Physics & Engineering">Physics & Engineering</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-750">Pages Count</label>
                  <input
                    type="number"
                    value={uPages}
                    onChange={(e) => setUPages(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-750">Size Estimate</label>
                  <input
                    type="text"
                    value={uSize}
                    onChange={(e) => setUSize(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-750">Search Keywords Tags (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Qubits, Physics, Superposition"
                  value={uTags}
                  onChange={(e) => setUTags(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 outline-none rounded-xl"
                />
              </div>

              <div className="pt-4 flex gap-3 justify-end text-xs">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md shadow-brand-500/10 cursor-pointer"
                >
                  Publish and Index Document
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
