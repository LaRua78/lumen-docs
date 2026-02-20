
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import DocumentCard from './components/DocumentCard';
import FolderCard from './components/FolderCard';
import PDFViewer from './components/PDFViewer';
import CategoryPicker from './components/CategoryPicker';
import { MOCK_DOCUMENTS, MOCK_FOLDERS } from './constants';
import { DocumentData, FolderData, ViewState, DocCategory } from './types';
import { Search, Menu, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<DocCategory | null>(null);
  const [currentFolder, setCurrentFolder] = useState<FolderData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewState, setViewState] = useState<ViewState>('HOME');
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredFolders = useMemo(() => {
    if (!activeCategory) return MOCK_FOLDERS;
    return MOCK_FOLDERS.filter(f => f.category === activeCategory);
  }, [activeCategory]);

  const displayDocs = useMemo(() => {
    const docs = searchQuery.trim() 
      ? MOCK_DOCUMENTS.filter(doc => 
          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.manufacturer?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : currentFolder 
        ? MOCK_DOCUMENTS.filter(doc => doc.folderId === currentFolder.id)
        : [];

    return docs;
  }, [searchQuery, currentFolder]);

  const getFolderDocCount = (folderId: string) => 
    MOCK_DOCUMENTS.filter(d => d.folderId === folderId).length;

  const handleCategoryClick = (cat: DocCategory) => {
    setActiveCategory(cat);
    setViewState('GRID');
    setCurrentFolder(null);
  };

  const handleFolderClick = (folder: FolderData) => {
    setCurrentFolder(folder);
    setViewState('FOLDER_CONTENTS');
    setSearchQuery('');
  };

  const handleDocumentOpen = (doc: DocumentData) => {
    setSelectedDoc(doc);
    setViewState('VIEWER');
    setIsSidebarOpen(false);
  };

  const handleBackNavigation = () => {
    if (viewState === 'GRID') {
      setActiveCategory(null);
      setViewState('HOME');
    } else if (viewState === 'FOLDER_CONTENTS') {
      setCurrentFolder(null);
      setViewState('GRID');
    } else if (viewState === 'VIEWER') {
      setViewState(currentFolder ? 'FOLDER_CONTENTS' : 'GRID');
      setSelectedDoc(null);
    }
  };

  const resetToHome = () => {
    setActiveCategory(null);
    setCurrentFolder(null);
    setViewState('HOME');
    setSearchQuery('');
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-[100dvh] w-full bg-gray-950 text-gray-100 font-sans overflow-hidden">
      <Sidebar 
        activeCategory={activeCategory} 
        onCategorySelect={(cat) => {
          if (cat) {
            handleCategoryClick(cat as DocCategory);
          } else {
            resetToHome();
          }
        }} 
        viewState={viewState}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        {viewState === 'HOME' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="h-16 lg:hidden flex items-center px-4 shrink-0 border-b border-gray-800">
               <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-400 hover:text-white rounded-lg">
                  <Menu className="w-6 h-6" />
                </button>
                <span className="ml-3 font-bold text-lg">LumenDocs</span>
            </header>
            <CategoryPicker onSelect={handleCategoryClick} />
          </div>
        )}

        {(viewState === 'GRID' || viewState === 'FOLDER_CONTENTS') && (
          <>
            <header className="h-16 lg:h-20 border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm flex items-center justify-between px-4 sm:px-8 gap-3 shrink-0 z-20">
              <div className="flex items-center gap-3 flex-1">
                <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white rounded-lg">
                  <Menu className="w-6 h-6" />
                </button>
                <button onClick={handleBackNavigation} className="p-2 -ml-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1 max-w-xl">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-gray-500 group-focus-within:text-amber-500" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-xl bg-gray-800 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder={currentFolder ? `Pesquisar em ${currentFolder.name}...` : "Pesquisar documentação..."}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 pb-20 sm:pb-8">
              <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {currentFolder ? currentFolder.name : activeCategory === DocCategory.MANUAL ? 'Manuais de Equipamento' : 'Riders & Plantas'}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {currentFolder ? currentFolder.description : 'Explore as pastas de documentação técnica disponível.'}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {searchQuery.trim() ? (
                    displayDocs.map(doc => <DocumentCard key={doc.id} doc={doc} onOpen={handleDocumentOpen} />)
                  ) : viewState === 'GRID' ? (
                    filteredFolders.map(folder => (
                      <FolderCard key={folder.id} folder={folder} fileCount={getFolderDocCount(folder.id)} onClick={handleFolderClick} />
                    ))
                  ) : (
                    displayDocs.map(doc => <DocumentCard key={doc.id} doc={doc} onOpen={handleDocumentOpen} />)
                  )}
                </div>
                
                {displayDocs.length === 0 && searchQuery && (
                  <div className="py-20 text-center text-gray-500">Nenhum resultado encontrado.</div>
                )}
              </div>
            </div>
          </>
        )}
        
        {viewState === 'VIEWER' && selectedDoc && (
          <PDFViewer doc={selectedDoc} onClose={handleBackNavigation} />
        )}
      </main>
    </div>
  );
};

export default App;
