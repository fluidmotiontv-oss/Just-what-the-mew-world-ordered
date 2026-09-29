import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Upload,
  FileText,
  Check,
  Sparkles,
  Lock,
  Plus,
  Trash2,
  Eye,
  FileUp,
  Layers,
  Mail,
  HardDrive,
  RefreshCw,
  LogOut,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { User } from 'firebase/auth';
import { IngestedDocument } from '../types';
import { createIngestedDocument } from '../data/ingestedDocumentsData';
import { ambientAudio } from '../audio/ambientAudio';
import {
  initAuth,
  googleSignIn,
  logoutGoogle,
  getAccessToken,
} from '../services/googleAuth';
import {
  listDrivePdfDocuments,
  fetchDriveFileContent,
  listGmailDocuments,
  fetchGmailAttachmentContent,
  DriveDocumentItem,
  GmailDocumentItem,
} from '../services/googleWorkspaceService';

interface DocumentIngestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  ingestedDocuments: IngestedDocument[];
  onAddDocument: (doc: IngestedDocument) => void;
  onRemoveDocument: (docId: string) => void;
  onSelectDocument: (doc: IngestedDocument) => void;
}

export const DocumentIngestionModal: React.FC<DocumentIngestionModalProps> = ({
  isOpen,
  onClose,
  ingestedDocuments,
  onAddDocument,
  onRemoveDocument,
  onSelectDocument,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'drive' | 'gmail' | 'library'>('upload');
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('Sovereign Architecture');
  const [docClearance, setDocClearance] = useState<'Public' | 'Restricted' | 'Classified Level-4'>('Public');
  const [docContent, setDocContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Google Workspace Integration State
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Drive & Gmail Lists
  const [driveFiles, setDriveFiles] = useState<DriveDocumentItem[]>([]);
  const [isLoadingDrive, setIsLoadingDrive] = useState(false);
  const [gmailMessages, setGmailMessages] = useState<GmailDocumentItem[]>([]);
  const [isLoadingGmail, setIsLoadingGmail] = useState(false);
  const [importingId, setImportingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );

    return () => unsubscribe();
  }, [isOpen]);

  // Load Drive files when tab is selected and user is authed
  useEffect(() => {
    if (activeTab === 'drive' && googleToken && driveFiles.length === 0) {
      loadDriveFiles(googleToken);
    } else if (activeTab === 'gmail' && googleToken && gmailMessages.length === 0) {
      loadGmailMessages(googleToken);
    }
  }, [activeTab, googleToken]);

  const handleGoogleLogin = async () => {
    setIsAuthenticating(true);
    setAuthError(null);
    ambientAudio.playSound('click');

    try {
      const res = await googleSignIn();
      if (res) {
        setGoogleUser(res.user);
        setGoogleToken(res.accessToken);
        ambientAudio.playSound('success');

        if (activeTab === 'drive') {
          loadDriveFiles(res.accessToken);
        } else if (activeTab === 'gmail') {
          loadGmailMessages(res.accessToken);
        }
      }
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Failed to authenticate with Google');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleGoogleLogout = async () => {
    ambientAudio.playSound('click');
    await logoutGoogle();
    setGoogleUser(null);
    setGoogleToken(null);
    setDriveFiles([]);
    setGmailMessages([]);
  };

  const loadDriveFiles = async (token: string) => {
    setIsLoadingDrive(true);
    setAuthError(null);
    try {
      const files = await listDrivePdfDocuments(token);
      setDriveFiles(files);
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Failed to list Google Drive PDFs');
    } finally {
      setIsLoadingDrive(false);
    }
  };

  const loadGmailMessages = async (token: string) => {
    setIsLoadingGmail(true);
    setAuthError(null);
    try {
      const msgs = await listGmailDocuments(token);
      setGmailMessages(msgs);
    } catch (err: any) {
      console.error(err);
      setAuthError(err.message || 'Failed to search Gmail documents');
    } finally {
      setIsLoadingGmail(false);
    }
  };

  const handleImportDriveFile = async (file: DriveDocumentItem) => {
    if (!googleToken) return;
    setImportingId(file.id);
    ambientAudio.playSound('click');

    try {
      const content = await fetchDriveFileContent(file.id, file.mimeType, googleToken);
      const category = file.name.toLowerCase().includes('finance')
        ? 'Sovereign Finance'
        : file.name.toLowerCase().includes('spec')
        ? 'Hardware & Energy'
        : 'Google Drive Archive';

      const newDoc = createIngestedDocument(
        file.name.replace(/\.[^/.]+$/, ''),
        file.name,
        content,
        category,
        'Public'
      );

      onAddDocument(newDoc);
      ambientAudio.playSound('success');

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f0ff', '#8b5cf6', '#f59e0b'],
        });
      } catch {}

      setActiveTab('library');
    } catch (err: any) {
      console.error(err);
      setAuthError(`Failed to ingest file: ${err.message}`);
    } finally {
      setImportingId(null);
    }
  };

  const handleImportGmailAttachment = async (
    msg: GmailDocumentItem,
    att: GmailDocumentItem['attachments'][0]
  ) => {
    if (!googleToken) return;
    setImportingId(att.attachmentId);
    ambientAudio.playSound('click');

    try {
      const content = await fetchGmailAttachmentContent(
        msg.messageId,
        att.attachmentId,
        att.filename,
        googleToken
      );

      const category = att.filename.toLowerCase().includes('report')
        ? 'Operational Protocols'
        : 'Gmail Ingested Dossier';

      const newDoc = createIngestedDocument(
        `${msg.subject} - ${att.filename}`,
        att.filename,
        content,
        category,
        'Restricted'
      );

      onAddDocument(newDoc);
      ambientAudio.playSound('success');

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f0ff', '#8b5cf6', '#f59e0b'],
        });
      } catch {}

      setActiveTab('library');
    } catch (err: any) {
      console.error(err);
      setAuthError(`Failed to ingest email attachment: ${err.message}`);
    } finally {
      setImportingId(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setDocContent(text);
      setDocTitle(file.name.replace(/\.[^/.]+$/, ''));
      ambientAudio.playSound('page');
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setDocContent(text);
      setDocTitle(file.name.replace(/\.[^/.]+$/, ''));
      ambientAudio.playSound('page');
    };
    reader.readAsText(file);
  };

  const handleManualIngest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docContent.trim()) return;

    setIsProcessing(true);
    ambientAudio.playSound('click');

    setTimeout(() => {
      const newDoc = createIngestedDocument(
        docTitle.trim() || 'Untitled Sovereign Manuscript',
        `${(docTitle.trim() || 'document').toLowerCase().replace(/\s+/g, '_')}.md`,
        docContent,
        docCategory,
        docClearance
      );

      onAddDocument(newDoc);
      setIsProcessing(false);
      setDocTitle('');
      setDocContent('');
      setActiveTab('library');
      ambientAudio.playSound('success');

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f0ff', '#8b5cf6', '#f59e0b'],
        });
      } catch {}
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/85 backdrop-blur-2xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c101a] border border-cyan-500/40 shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-[#080b12]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Upload className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  SecretaryBot Multi-Source Ingestion Pipeline
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-300">
                  Gmail & Drive Ready
                </span>
              </div>
              <h3 className="text-sm font-semibold text-neutral-200">
                Document & PDF Ingestion Compiler into 3D Spatial Presentation
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors border border-neutral-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation & Account Status */}
        <div className="flex flex-wrap items-center justify-between px-6 py-2.5 bg-[#0a0e16] border-b border-neutral-800/80 text-xs font-mono gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'upload'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Local Files / Text</span>
            </button>

            <button
              onClick={() => setActiveTab('drive')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'drive'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Google Drive PDFs</span>
            </button>

            <button
              onClick={() => setActiveTab('gmail')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'gmail'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Gmail Documents</span>
            </button>

            <button
              onClick={() => setActiveTab('library')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'library'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D Library ({ingestedDocuments.length})</span>
            </button>
          </div>

          {/* Google Connection Pill */}
          {googleUser ? (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="truncate max-w-[130px]">{googleUser.email}</span>
              <button
                onClick={handleGoogleLogout}
                title="Disconnect Google account"
                className="text-neutral-500 hover:text-rose-400 transition-colors ml-1"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-[11px] font-mono transition-colors"
            >
              <Mail className="w-3 h-3" />
              <span>{isAuthenticating ? 'Connecting...' : 'Connect Google'}</span>
            </button>
          )}
        </div>

        {/* Global Error Banner */}
        {authError && (
          <div className="px-6 py-2 bg-rose-950/40 border-b border-rose-500/30 text-rose-300 text-xs font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{authError}</span>
            </div>
            <button onClick={() => setAuthError(null)} className="text-rose-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Main Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-neutral-200">
          {/* TAB 1: MANUAL UPLOAD / PASTE */}
          {activeTab === 'upload' && (
            <form onSubmit={handleManualIngest} className="space-y-5">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all ${
                  isDragOver
                    ? 'border-cyan-400 bg-cyan-950/30'
                    : 'border-neutral-700/80 hover:border-cyan-500/50 bg-[#090d16]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.json,.csv,.js,.ts,.html,.tex,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <FileUp className="w-10 h-10 text-cyan-400 mx-auto mb-3 animate-bounce" />
                <h4 className="text-sm font-bold font-sans text-white">
                  Drop your local PDF, Markdown, or text documents here
                </h4>
                <p className="text-xs text-neutral-400 font-sans mt-1">
                  Or switch to the <strong className="text-cyan-300">Google Drive PDFs</strong> or <strong className="text-cyan-300">Gmail Documents</strong> tabs above.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-neutral-300 block">
                    Document Title:
                  </label>
                  <input
                    type="text"
                    required
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="e.g. Pacific Autonomous Compute Schematics"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-neutral-300 block">
                    Classification Category:
                  </label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 focus:outline-none focus:border-cyan-400 font-sans"
                  >
                    <option value="Sovereign Architecture">Sovereign Architecture</option>
                    <option value="Cognitive Chronobiology">Cognitive Chronobiology</option>
                    <option value="Hardware & Energy">Hardware & Energy</option>
                    <option value="Linguistic Engineering">Linguistic Engineering</option>
                    <option value="Sovereign Finance">Sovereign Finance</option>
                    <option value="Operational Protocols">Operational Protocols</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 block">
                  Security Clearance Tier:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Public', 'Restricted', 'Classified Level-4'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setDocClearance(tier)}
                      className={`py-2 px-3 rounded-xl text-xs font-mono transition-all border ${
                        docClearance === tier
                          ? tier === 'Classified Level-4'
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                            : 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-neutral-300 block">
                  Document Text / Manuscript Content:
                </label>
                <textarea
                  rows={5}
                  required
                  value={docContent}
                  onChange={(e) => setDocContent(e.target.value)}
                  placeholder="Paste or type document content here. SecretaryBot will index, summarize, and project it into 3D spatial coordinates..."
                  className="w-full p-3.5 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400 font-mono leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] font-mono text-neutral-500">
                  {docContent.trim() ? `${docContent.trim().split(/\s+/).length} words ready for ingestion` : 'Enter text to compile'}
                </span>

                <button
                  type="submit"
                  disabled={isProcessing || !docContent.trim()}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-xs font-sans tracking-wide shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isProcessing ? 'Compiling to 3D Space...' : 'Ingest to 3D Presentation'}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: GOOGLE DRIVE PDFS */}
          {activeTab === 'drive' && (
            <div className="space-y-4">
              {!googleUser ? (
                <div className="text-center py-10 px-4 rounded-2xl bg-[#090d16] border border-neutral-800 space-y-4">
                  <div className="p-3 w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                    <HardDrive className="w-6 h-6" />
                  </div>
                  <div className="max-w-md mx-auto space-y-1">
                    <h4 className="text-base font-bold font-sans text-white">
                      Connect Google Drive
                    </h4>
                    <p className="text-xs text-neutral-400 font-sans">
                      Authorize read-only access to browse and ingest PDF files and documents stored in your Google Drive directly into the 3D spatial presentation.
                    </p>
                  </div>

                  {/* Official Google Sign-in Button */}
                  <div className="pt-2">
                    <button
                      onClick={handleGoogleLogin}
                      disabled={isAuthenticating}
                      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-neutral-800 font-medium text-xs shadow-md hover:bg-neutral-100 transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                      </svg>
                      <span>{isAuthenticating ? 'Connecting with Google...' : 'Sign in with Google'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-400 border-b border-neutral-800 pb-2">
                    <span className="flex items-center gap-2">
                      <span>Google Drive PDFs</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                        {driveFiles.length} files found
                      </span>
                    </span>
                    <button
                      onClick={() => googleToken && loadDriveFiles(googleToken)}
                      disabled={isLoadingDrive}
                      className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingDrive ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {isLoadingDrive ? (
                    <div className="py-12 text-center text-xs font-mono text-neutral-400 space-y-2">
                      <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin mx-auto" />
                      <p>Scanning your Google Drive for PDF documents...</p>
                    </div>
                  ) : driveFiles.length === 0 ? (
                    <div className="py-8 text-center text-xs text-neutral-400 bg-[#090d16] rounded-xl border border-neutral-800">
                      No PDF or text documents found in your Google Drive. Upload a PDF to Drive or use the local upload tab!
                    </div>
                  ) : (
                    <div className="grid gap-2.5 max-h-[420px] overflow-y-auto">
                      {driveFiles.map((file) => (
                        <div
                          key={file.id}
                          className="p-3.5 rounded-xl bg-[#090d16] border border-neutral-800 hover:border-cyan-500/40 transition-all flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div className="overflow-hidden">
                              <h4 className="text-xs font-bold font-sans text-white truncate max-w-sm sm:max-w-md">
                                {file.name}
                              </h4>
                              <p className="text-[11px] font-mono text-neutral-500">
                                {file.mimeType.split('/').pop()?.toUpperCase()} · {file.modifiedTime ? new Date(file.modifiedTime).toLocaleDateString() : ''}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleImportDriveFile(file)}
                            disabled={importingId === file.id}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs font-mono transition-transform hover:scale-105 shrink-0 disabled:opacity-60"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{importingId === file.id ? 'Ingesting...' : 'Ingest to 3D'}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: GMAIL DOCUMENTS */}
          {activeTab === 'gmail' && (
            <div className="space-y-4">
              {!googleUser ? (
                <div className="text-center py-10 px-4 rounded-2xl bg-[#090d16] border border-neutral-800 space-y-4">
                  <div className="p-3 w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="max-w-md mx-auto space-y-1">
                    <h4 className="text-base font-bold font-sans text-white">
                      Connect Gmail Inbox
                    </h4>
                    <p className="text-xs text-neutral-400 font-sans">
                      Authorize read-only access to scan your email inbox for PDF attachments and documents, importing them straight into the 3D spatial presentation.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleGoogleLogin}
                      disabled={isAuthenticating}
                      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-neutral-800 font-medium text-xs shadow-md hover:bg-neutral-100 transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                      </svg>
                      <span>{isAuthenticating ? 'Connecting with Google...' : 'Sign in with Google'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-400 border-b border-neutral-800 pb-2">
                    <span className="flex items-center gap-2">
                      <span>Emails with Document Attachments</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                        {gmailMessages.length} emails
                      </span>
                    </span>
                    <button
                      onClick={() => googleToken && loadGmailMessages(googleToken)}
                      disabled={isLoadingGmail}
                      className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingGmail ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {isLoadingGmail ? (
                    <div className="py-12 text-center text-xs font-mono text-neutral-400 space-y-2">
                      <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin mx-auto" />
                      <p>Searching Gmail for emails with document attachments...</p>
                    </div>
                  ) : gmailMessages.length === 0 ? (
                    <div className="py-8 text-center text-xs text-neutral-400 bg-[#090d16] rounded-xl border border-neutral-800">
                      No emails with PDF or document attachments found in the last batch.
                    </div>
                  ) : (
                    <div className="grid gap-3 max-h-[420px] overflow-y-auto">
                      {gmailMessages.map((msg) => (
                        <div
                          key={msg.messageId}
                          className="p-4 rounded-xl bg-[#090d16] border border-neutral-800 hover:border-cyan-500/40 transition-all space-y-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-xs font-bold font-sans text-white">
                                {msg.subject}
                              </h4>
                              <p className="text-[11px] font-mono text-neutral-400">
                                From: {msg.from} · {msg.date ? new Date(msg.date).toLocaleDateString() : ''}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs text-neutral-400 font-sans line-clamp-1 italic">
                            "{msg.snippet}"
                          </p>

                          {/* Attachment badges */}
                          {msg.attachments.length > 0 && (
                            <div className="pt-2 border-t border-neutral-800/80 flex flex-wrap items-center gap-2">
                              {msg.attachments.map((att) => (
                                <button
                                  key={att.attachmentId}
                                  onClick={() => handleImportGmailAttachment(msg, att)}
                                  disabled={importingId === att.attachmentId}
                                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 text-xs font-mono transition-all disabled:opacity-60"
                                >
                                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>{att.filename}</span>
                                  <Sparkles className="w-3 h-3 text-amber-400" />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: INGESTED LIBRARY IN 3D SPACE */}
          {activeTab === 'library' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 border-b border-neutral-800 pb-2">
                <span>Active Ingested Dossiers in 3D Space</span>
                <span>{ingestedDocuments.length} Projected Nodes</span>
              </div>

              <div className="grid gap-3">
                {ingestedDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl bg-[#090d16] border border-neutral-800 hover:border-cyan-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            doc.clearance === 'Classified Level-4'
                              ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                              : 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                          }`}
                        >
                          {doc.clearance}
                        </span>
                        <span className="text-xs font-mono text-neutral-400">
                          {doc.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold font-sans text-white">
                        {doc.title}
                      </h4>
                      <p className="text-xs text-neutral-400 font-sans line-clamp-1">
                        {doc.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          onClose();
                          onSelectDocument(doc);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Dossier</span>
                      </button>

                      <button
                        onClick={() => onRemoveDocument(doc.id)}
                        className="p-1.5 rounded-lg bg-neutral-900 hover:bg-rose-950/40 text-neutral-500 hover:text-rose-400 border border-neutral-800 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
