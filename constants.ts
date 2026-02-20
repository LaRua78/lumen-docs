
import { DocCategory, DocumentData, FolderData } from './types';

// --- AUXILIAR: Extrair ID do Drive para Thumbnail ---
const getDriveId = (url: string) => {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

const driveThumb = (url: string) => {
  const id = getDriveId(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w800` : url;
};

// --- FOLDERS (Pastas de Equipamentos e Espaços) ---
export const MOCK_FOLDERS: FolderData[] = [
  // --- ESPAÇOS (Riders & Plantas) ---
  {
    id: 'f-ga',
    name: 'Grande Auditório',
    category: DocCategory.RIDER,
    thumbnailUrl: 'https://drive.google.com/thumbnail?id=1SuATBCoe0SlOX0IMGIbb-rrlEpNxQ2pv&sz=w800',
    description: 'Documentação técnica, plantas e rider do Grande Auditório.'
  },
  {
    id: 'f-pa',
    name: 'Pequeno Auditório',
    category: DocCategory.RIDER,
    thumbnailUrl: 'https://drive.google.com/thumbnail?id=1Z_RmR-hOdGA5wn6DES5THgNfnLtuqF6t&sz=w800',
    description: 'Documentação técnica, plantas e rider do Pequeno Auditório.'
  },
  {
    id: 'f-bb',
    name: 'Blackbox',
    category: DocCategory.RIDER,
    thumbnailUrl: 'https://drive.google.com/thumbnail?id=1TOM6Puaw5DVBQdq72JVt7H_LaFTTBX1H&sz=w800',
    description: 'Documentação técnica e rider do espaço Blackbox.'
  },

  // --- EQUIPAMENTOS (Manuais) ---
  {
    id: 'f-grandma3',
    name: 'GrandMA3',
    category: DocCategory.MANUAL,
    thumbnailUrl: 'http://isquint.net/wp-content/uploads/2008/09/ma_logo.gif',
    description: 'Consolas de controlo de iluminação de última geração.'
  },
  {
    id: 'f-leding-dbolt',
    name: 'Leding D-Bolt C',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1v7Ex-VaTjkgfJ3xtkInqSmWgffbuAZ2s/view'),
    description: 'Iluminação LED versátil e robusta.'
  },
  {
    id: 'f-chauvet-colorado-quad',
    name: 'Chauvet Colorado 1 Quad Tour',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1U4lDCGhrt9lv6LxLjUo4zkUcABj9tI1g/view'),
    description: 'Wash LED RGBW de alta performance.'
  },
  {
    id: 'f-ayrton-rivale',
    name: 'Ayrton Rivale Profile',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1Hg6gVjV23kN8c8FmCIaTCQ4vsPq4yYHB/view'),
    description: 'Moving Head Profile LED ultra-compacto IP65.'
  },
  {
    id: 'f-ayrton-stradale',
    name: 'Ayrton Stradale Profile',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/11xVjgp8LLhLuVCYv5f1vCHo1eqx2LRVh/view'),
    description: 'Perfil LED de alta precisão para espetáculos.'
  },
  {
    id: 'f-ayrton-nando-502',
    name: 'Ayrton Nando 502 Wash',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1uq3y3Mp9ZL6UEI1CMr7RyzETru5TkyAW/view'),
    description: 'Wash LED potente com ótica avançada.'
  },
  {
    id: 'f-ayrton-wildsun-k9',
    name: 'Ayrton Wildsun K9 Wash',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1KgAXleEskHyFYSmtU-_h5oQKzcJMsKon/view'),
    description: 'Solução wash de grande formato.'
  },
  {
    id: 'f-etc-s4-led-s3',
    name: 'ETC Source Four LED Series 3',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1bZgeQmDc4gYeCQm58Q1lZPrHPljZWf8d/view'),
    description: 'O padrão da indústria para recorte LED Lustr X8.'
  },
  {
    id: 'f-rj-sully-315l',
    name: 'Robert Juliat Sully 315L 4C',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1xBOJEpUiQr8cSot32FAWkfc42o_z1twb/view'),
    description: 'Projetor Fresnel LED de 4 cores.'
  },
  {
    id: 'f-rj-bizet-674sx',
    name: 'Robert Juliat Bizet 674SX VW',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1AtBO2fW77ySTrsp41vycios7O6HR1pdL/view'),
    description: 'Recorte Variable White Robert Juliat.'
  },
  {
    id: 'f-rj-bizet-671sx',
    name: 'Robert Juliat Bizet 671SX VW',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1Q46zlv2ycJt4PJHLrjwYP3LgmZ0p5md_/view'),
    description: 'Recorte Robert Juliat de alta performance.'
  },
  {
    id: 'f-glp-x4s',
    name: 'GLP Impression X4 S',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1GFmP4c2fFd8CwVrcSB0ZJoTDZdo11viQ/view'),
    description: 'Mini LED Wash rápido com zoom eletrónico.'
  },
  {
    id: 'f-chauvet-colorado-tri',
    name: 'Chauvet Colorado 1 Tri Tour',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1xPERS0OfiQUWk72osi5ox61pnlOQqXkE/view'),
    description: 'Luminária wash com LEDs Tri-color.'
  },
  {
    id: 'f-leding-solarzoom',
    name: 'Leding SolarZoom V.3',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1tQ4Y1H4AHXAdPxT4C87hlubthcMNs-YS/view'),
    description: 'Projetor wash versátil SolarZoom.'
  },
  {
    id: 'f-chauvet-maverick-force',
    name: 'Chauvet Maverick Force S Spot',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1On8oFIe_RdeCkEXMZNDjZHBBfvAF3mBV/view'),
    description: 'Moving head spot compacto e leve.'
  },
  {
    id: 'f-chromaq-cf48',
    name: 'Chroma Q Color Force 48',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1k3K_RT0wCPNEY3rhJiNbtwMUkxr9_XED/view'),
    description: 'Barra LED wash potente de 48 polegadas.'
  },
  {
    id: 'f-chromaq-cf72',
    name: 'Chroma Q Color Force 72',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1kTtA-KB-zcYAIDuWFjxK1btiT6ifkUlx/view'),
    description: 'Barra LED wash potente de 72 polegadas.'
  },
  {
    id: 'f-robe-spiider',
    name: 'Robe Spiider',
    category: DocCategory.MANUAL,
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1wpFSsPvLYR-Zwitv02N0tDDf_9ctnX7x/view'),
    description: 'Washbeam LED com efeito Flower.'
  }
];

// --- DOCUMENTS (Ficheiros Individuais) ---
export const MOCK_DOCUMENTS: DocumentData[] = [
  // GRANDMA3
  {
    id: 'd-gma3-1',
    folderId: 'f-grandma3',
    title: 'grandma3 User Manual v2.3.1.3',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2025-10-27',
    url: 'https://drive.google.com/file/d/1cOES8s9YaCy45DuyAdjbRNNyP6m63Xar/view',
    thumbnailUrl: 'http://isquint.net/wp-content/uploads/2008/09/ma_logo.gif',
    description: 'Manual de utilizador completo 2025.'
  },

  // LEDING D-BOLT C
  {
    id: 'd-dbolt-1',
    folderId: 'f-leding-dbolt',
    title: 'D-BOLTC Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1v7Ex-VaTjkgfJ3xtkInqSmWgffbuAZ2s/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1v7Ex-VaTjkgfJ3xtkInqSmWgffbuAZ2s/view'),
    description: 'Manual técnico do projetor D-Bolt C.'
  },
  {
    id: 'd-dbolt-2',
    folderId: 'f-leding-dbolt',
    title: 'D-BOLT W User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1iZGo3BrF4L47DVYP3bF9GdKj1SJQJiLE/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1iZGo3BrF4L47DVYP3bF9GdKj1SJQJiLE/view'),
    description: 'Manual de utilizador D-Bolt W.'
  },

  // CHAUVET COLORADO 1 QUAD TOUR
  {
    id: 'd-cq-1',
    folderId: 'f-chauvet-colorado-quad',
    title: 'Colorado 1 Quad Zoom Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1U4lDCGhrt9lv6LxLjUo4zkUcABj9tI1g/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1U4lDCGhrt9lv6LxLjUo4zkUcABj9tI1g/view'),
    description: 'User Manual Rev2.'
  },
  {
    id: 'd-cq-2',
    folderId: 'f-chauvet-colorado-quad',
    title: 'Colorado 1 Quad Zoom QRG',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1cwFfJ59-43yrlSwXI_dCxwFjW_4vO2qe/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1cwFfJ59-43yrlSwXI_dCxwFjW_4vO2qe/view'),
    description: 'Guia de referência rápida Rev3.'
  },
  {
    id: 'd-cq-3',
    folderId: 'f-chauvet-colorado-quad',
    title: 'Colorado 1 Quad Zoom DMX Chart',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/11hBb3LIlsIUIK-y4kV1ybaYLYaDiEmSW/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/11hBb3LIlsIUIK-y4kV1ybaYLYaDiEmSW/view'),
    description: 'Tabela de canais DMX.'
  },

  // AYRTON RIVALE PROFILE
  {
    id: 'd-ar-1',
    folderId: 'f-ayrton-rivale',
    title: 'Rivale Profile Web Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1Hg6gVjV23kN8c8FmCIaTCQ4vsPq4yYHB/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1Hg6gVjV23kN8c8FmCIaTCQ4vsPq4yYHB/view'),
    description: 'Manual online versão V121.'
  },
  {
    id: 'd-ar-2',
    folderId: 'f-ayrton-rivale',
    title: 'Rivale Profile Specification Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1-Yv8-YtXBEqkdB_fezoBiKS1WYBr2en2/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1-Yv8-YtXBEqkdB_fezoBiKS1WYBr2en2/view'),
    description: 'Folha de especificações técnica V9.'
  },
  {
    id: 'd-ar-3',
    folderId: 'f-ayrton-rivale',
    title: 'Rivale Profile DMX Chart',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1cTWb4iPn5laetkwTy2U9LiI2AJzSnphM/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1cTWb4iPn5laetkwTy2U9LiI2AJzSnphM/view'),
    description: 'Canais DMX versão V118.'
  },

  // AYRTON STRADALE PROFILE
  {
    id: 'd-as-1',
    folderId: 'f-ayrton-stradale',
    title: 'Stradale Profile Specification Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1r-YqiRNBdBpyeu-sHtJuwE-grzTvb7pk/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1r-YqiRNBdBpyeu-sHtJuwE-grzTvb7pk/view'),
    description: 'Spec Sheet V8.'
  },
  {
    id: 'd-as-2',
    folderId: 'f-ayrton-stradale',
    title: 'Stradale Profile User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/11xVjgp8LLhLuVCYv5f1vCHo1eqx2LRVh/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/11xVjgp8LLhLuVCYv5f1vCHo1eqx2LRVh/view'),
    description: 'Manual completo em Inglês.'
  },
  {
    id: 'd-as-3',
    folderId: 'f-ayrton-stradale',
    title: 'Stradale Profile DMX Chart',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1M2Hg4JSJN34M-AzVxJBj0_CZmK_KxA9o/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1M2Hg4JSJN34M-AzVxJBj0_CZmK_KxA9o/view'),
    description: 'Tabela DMX versão V1.'
  },

  // AYRTON NANDO 502 WASH
  {
    id: 'd-an-1',
    folderId: 'f-ayrton-nando-502',
    title: 'NANDO 502 Specification Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1MSmYycxiH30pyb_QVAqfNLrGWxmjv5t4/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1MSmYycxiH30pyb_QVAqfNLrGWxmjv5t4/view'),
    description: 'Spec Sheet V7.'
  },
  {
    id: 'd-an-2',
    folderId: 'f-ayrton-nando-502',
    title: 'Nando 502 Wash Web Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1uq3y3Mp9ZL6UEI1CMr7RyzETru5TkyAW/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1uq3y3Mp9ZL6UEI1CMr7RyzETru5TkyAW/view'),
    description: 'Versão Web V113.'
  },
  {
    id: 'd-an-3',
    folderId: 'f-ayrton-nando-502',
    title: 'Nando 502 Wash DMX V113',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1H2RO7TjONTU-2XUt1bFd1k_uG1M_TTTQ/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1H2RO7TjONTU-2XUt1bFd1k_uG1M_TTTQ/view'),
    description: 'Tabela DMX detalhada V113.'
  },
  {
    id: 'd-an-4',
    folderId: 'f-ayrton-nando-502',
    title: 'Nando 502 Wash DMX Chart v01-2',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1A5dJPcv4_Q-VBGsINc7MR7ehagAOKRci/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1A5dJPcv4_Q-VBGsINc7MR7ehagAOKRci/view'),
    description: 'Tabela DMX alternativa.'
  },

  // AYRTON WILDSUN K9 WASH
  {
    id: 'd-wk-1',
    folderId: 'f-ayrton-wildsun-k9',
    title: 'WildSun K9 Wash Web Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1KgAXleEskHyFYSmtU-_h5oQKzcJMsKon/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1KgAXleEskHyFYSmtU-_h5oQKzcJMsKon/view'),
    description: 'Manual Web V102.'
  },
  {
    id: 'd-wk-2',
    folderId: 'f-ayrton-wildsun-k9',
    title: 'WildSun K9 Wash DMX V102',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1GVIaRqtOOuAqXvsbG1sVxo6dQVm3Ez7J/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1GVIaRqtOOuAqXvsbG1sVxo6dQVm3Ez7J/view'),
    description: 'Canais DMX V102.'
  },
  {
    id: 'd-wk-3',
    folderId: 'f-ayrton-wildsun-k9',
    title: 'WildSun K9 Wash DMX Chart V1',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/10jrJTb9cpr1VnSH3XRRRI-fFWx4O7ciN/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/10jrJTb9cpr1VnSH3XRRRI-fFWx4O7ciN/view'),
    description: 'DMX Chart V1.'
  },

  // ETC SOURCE FOUR LED SERIES 3
  {
    id: 'd-etc-1',
    folderId: 'f-etc-s4-led-s3',
    title: 'S4 LED Series 3 User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1bZgeQmDc4gYeCQm58Q1lZPrHPljZWf8d/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1bZgeQmDc4gYeCQm58Q1lZPrHPljZWf8d/view'),
    description: 'Versão 1.4.0 revA.'
  },
  {
    id: 'd-etc-2',
    folderId: 'f-etc-s4-led-s3',
    title: 'Source Four LED Series 3 Datasheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/14zHyNDEVSk7g6MqqesRaMHOPp0-YZkhi/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/14zHyNDEVSk7g6MqqesRaMHOPp0-YZkhi/view'),
    description: 'Datasheet revI.'
  },

  // ROBERT JULIAT SULLY 315L 4C
  {
    id: 'd-rj-sully-1',
    folderId: 'f-rj-sully-315l',
    title: 'SULLY 305L User Manual EN',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1xBOJEpUiQr8cSot32FAWkfc42o_z1twb/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1xBOJEpUiQr8cSot32FAWkfc42o_z1twb/view'),
    description: 'Manual de utilizador completo.'
  },
  {
    id: 'd-rj-sully-2',
    folderId: 'f-rj-sully-315l',
    title: 'SULLY 305L Quick Start',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/11lraRsg9ok3dIxSmbuClhTUcNSrGawGn/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/11lraRsg9ok3dIxSmbuClhTUcNSrGawGn/view'),
    description: 'Guia rápido v1 EN-FR.'
  },
  {
    id: 'd-rj-sully-3',
    folderId: 'f-rj-sully-315l',
    title: 'Robert Juliat 315LF 4C Spec Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/17qCGAC1dNglHY4WZEuNsRQL1JWYqwVbj/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/17qCGAC1dNglHY4WZEuNsRQL1JWYqwVbj/view'),
    description: 'Folha de especificações 315LF.'
  },

  // ROBERT JULIAT BIZET 674SX VW
  {
    id: 'd-rj-674-1',
    folderId: 'f-rj-bizet-674sx',
    title: 'BIZET 670SX Manual EN',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1gZhkUioA1E1NMRP2DkNHyIoKqNQfKQWc/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1gZhkUioA1E1NMRP2DkNHyIoKqNQfKQWc/view'),
    description: 'Manual de utilizador Bizet.'
  },
  {
    id: 'd-rj-674-2',
    folderId: 'f-rj-bizet-674sx',
    title: 'RJ 674SX VW Spec Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1AtBO2fW77ySTrsp41vycios7O6HR1pdL/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1AtBO2fW77ySTrsp41vycios7O6HR1pdL/view'),
    description: 'Especificações técnicas.'
  },

  // ROBERT JULIAT BIZET 671SX VW
  {
    id: 'd-rj-671-1',
    folderId: 'f-rj-bizet-671sx',
    title: 'BIZET 670SX Manual v1 EN',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1k4mwJXAzIcajBKtufXqs20lmpnFurpOZ/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1k4mwJXAzIcajBKtufXqs20lmpnFurpOZ/view'),
    description: 'Manual de utilizador série 670.'
  },
  {
    id: 'd-rj-671-2',
    folderId: 'f-rj-bizet-671sx',
    title: 'RJ 671SX VW Spec Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1Q46zlv2ycJt4PJHLrjwYP3LgmZ0p5md_/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1Q46zlv2ycJt4PJHLrjwYP3LgmZ0p5md_/view'),
    description: 'Especificações técnicas 671SX.'
  },

  // GLP IMPRESSION X4 S
  {
    id: 'd-glp-1',
    folderId: 'f-glp-x4s',
    title: 'Impression X4 S Manual EN',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1GFmP4c2fFd8CwVrcSB0ZJoTDZdo11viQ/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1GFmP4c2fFd8CwVrcSB0ZJoTDZdo11viQ/view'),
    description: 'Versão 1.5.'
  },
  {
    id: 'd-glp-2',
    folderId: 'f-glp-x4s',
    title: 'Impression X4 S DMX Patterns',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1PMSmKSP-I0tFCjX8FYqTYgUwxBAZb1ue/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1PMSmKSP-I0tFCjX8FYqTYgUwxBAZb1ue/view'),
    description: 'Appendix A v1.00.'
  },
  {
    id: 'd-glp-3',
    folderId: 'f-glp-x4s',
    title: 'Impression X4 S DMX EN',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1EnPCJxLSeOD56gLqsIp1jIKyCZOUj5GS/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1EnPCJxLSeOD56gLqsIp1jIKyCZOUj5GS/view'),
    description: 'Tabela DMX principal.'
  },

  // CHAUVET COLORADO 1 TRI TOUR
  {
    id: 'd-ct-1',
    folderId: 'f-chauvet-colorado-tri',
    title: 'COLORado 1 Tri Tour CutSheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1t3iiu10ho7OJLbh7w4VI57XBArrRVpgC/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1t3iiu10ho7OJLbh7w4VI57XBArrRVpgC/view'),
    description: 'Folha de corte técnica.'
  },
  {
    id: 'd-ct-2',
    folderId: 'f-chauvet-colorado-tri',
    title: 'COLORado 1 Tri Tour User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1xPERS0OfiQUWk72osi5ox61pnlOQqXkE/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1xPERS0OfiQUWk72osi5ox61pnlOQqXkE/view'),
    description: 'Manual de utilizador completo.'
  },

  // LEDING SOLARZOOM V.3
  {
    id: 'd-sz-1',
    folderId: 'f-leding-solarzoom',
    title: 'SolarZoom Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1dVc7Lh_WFnb_xIZpsJR1UvTNzU3II2pE/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1dVc7Lh_WFnb_xIZpsJR1UvTNzU3II2pE/view'),
    description: 'Manual técnico.'
  },
  {
    id: 'd-sz-2',
    folderId: 'f-leding-solarzoom',
    title: 'SolarZoom RGBW Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1tQ4Y1H4AHXAdPxT4C87hlubthcMNs-YS/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1tQ4Y1H4AHXAdPxT4C87hlubthcMNs-YS/view'),
    description: 'Manual RGBW completo.'
  },

  // CHAUVET MAVERICK FORCE S SPOT
  {
    id: 'd-mf-1',
    folderId: 'f-chauvet-maverick-force',
    title: 'Maverick Force S Spot DMX Chart',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/19oOYpUJDIJFgMLOTNXRpX4gpnmBFV5AK/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/19oOYpUJDIJFgMLOTNXRpX4gpnmBFV5AK/view'),
    description: 'Canais DMX rev 1-1.'
  },
  {
    id: 'd-mf-2',
    folderId: 'f-chauvet-maverick-force',
    title: 'Maverick Force S Spot QRG',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1EBG7muKr49zKMqP8KR52sablm6R2xZ7T/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1EBG7muKr49zKMqP8KR52sablm6R2xZ7T/view'),
    description: 'Guia de referência rápida.'
  },
  {
    id: 'd-mf-3',
    folderId: 'f-chauvet-maverick-force',
    title: 'Maverick Force S Spot User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1On8oFIe_RdeCkEXMZNDjZHBBfvAF3mBV/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1On8oFIe_RdeCkEXMZNDjZHBBfvAF3mBV/view'),
    description: 'User Manual Rev8.'
  },

  // CHROMA Q COLOR FORCE 48
  {
    id: 'd-cf48-1',
    folderId: 'f-chromaq-cf48',
    title: 'Color Force 48 Quick Start Guide',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1kCUcKwqReANNO_5EmysenwruMhsK_Eop/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1kCUcKwqReANNO_5EmysenwruMhsK_Eop/view'),
    description: 'Guia de início rápido.'
  },
  {
    id: 'd-cf48-2',
    folderId: 'f-chromaq-cf48',
    title: 'Color Force 48 Spec Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1gymSpFvSSxl6hLtMpu9vtfTv0fRm6sov/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1gymSpFvSSxl6hLtMpu9vtfTv0fRm6sov/view'),
    description: 'Folha de especificações.'
  },
  {
    id: 'd-cf48-3',
    folderId: 'f-chromaq-cf48',
    title: 'Color Force 48 User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1k3K_RT0wCPNEY3rhJiNbtwMUkxr9_XED/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1k3K_RT0wCPNEY3rhJiNbtwMUkxr9_XED/view'),
    description: 'Manual de utilizador completo.'
  },

  // CHROMA Q COLOR FORCE 72
  {
    id: 'd-cf72-1',
    folderId: 'f-chromaq-cf72',
    title: 'Color Force 72 Quick Start Guide',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1xNUdQqPvZi5dPFQE3n7QzeeO_Ko26086/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1xNUdQqPvZi5dPFQE3n7QzeeO_Ko26086/view'),
    description: 'Guia rápido CF 72.'
  },
  {
    id: 'd-cf72-2',
    folderId: 'f-chromaq-cf72',
    title: 'Color Force 72 User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1kTtA-KB-zcYAIDuWFjxK1btiT6ifkUlx/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1kTtA-KB-zcYAIDuWFjxK1btiT6ifkUlx/view'),
    description: 'Manual completo CF 72.'
  },

  // ROBE SPIIDER
  {
    id: 'd-rs-1',
    folderId: 'f-robe-spiider',
    title: 'Robin Spiider RGBA User Manual',
    type: 'User Manual',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1p7QoVvMVjBcAs6xYIpX8bImFzeBMjY1l/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1p7QoVvMVjBcAs6xYIpX8bImFzeBMjY1l/view'),
    description: 'Manual original Robe.'
  },
  {
    id: 'd-rs-2',
    folderId: 'f-robe-spiider',
    title: 'Robin Spiider RGBA DMX Charts',
    type: 'DMX Chart',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1Lf1o-2LSnSlTvXWtNlN5IpZ9WRRf9Kbe/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1Lf1o-2LSnSlTvXWtNlN5IpZ9WRRf9Kbe/view'),
    description: 'Tabelas DMX completas.'
  },
  {
    id: 'd-rs-3',
    folderId: 'f-robe-spiider',
    title: 'Spiider Product Sheet',
    type: 'Quick Reference Guide',
    category: DocCategory.MANUAL,
    updatedAt: '2024-01-01',
    url: 'https://drive.google.com/file/d/1wpFSsPvLYR-Zwitv02N0tDDf_9ctnX7x/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1wpFSsPvLYR-Zwitv02N0tDDf_9ctnX7x/view'),
    description: 'Ficha de produto Robe.'
  },

  // ESPAÇOS (Consolidados)
  {
    id: 'd-ga-hlight',
    folderId: 'f-ga',
    title: 'Planta HouseLight GA - Fev 2026',
    type: 'Planta',
    category: DocCategory.RIDER,
    description: 'Iluminação fixa do Grande Auditório.',
    updatedAt: '2026-02-01',
    url: 'https://drive.google.com/file/d/1bEpMsX4w2NQ0uVzWEZsZOcXsRSTCh-Yh/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1bEpMsX4w2NQ0uVzWEZsZOcXsRSTCh-Yh/view')
  },
  {
    id: 'd-ga-rider',
    folderId: 'f-ga',
    title: 'Rider Técnico GA - Fev 2026',
    type: 'Rider Técnico',
    category: DocCategory.RIDER,
    description: 'Condições técnicas GA.',
    updatedAt: '2026-02-01',
    url: 'https://drive.google.com/file/d/1ZobdsraCxre9z4ttldHeCLhwlgD9cCle/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1ZobdsraCxre9z4ttldHeCLhwlgD9cCle/view')
  },
  {
    id: 'd-pa-rider',
    folderId: 'f-pa',
    title: 'Rider Técnico PA - 2025',
    type: 'Rider Técnico',
    category: DocCategory.RIDER,
    description: 'Especificações técnicas PA.',
    updatedAt: '2025-01-01',
    url: 'https://drive.google.com/file/d/15R6VuO8eap5qLetapLDiCwMn3xjarGBA/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/15R6VuO8eap5qLetapLDiCwMn3xjarGBA/view')
  },
  {
    id: 'd-pa-hlight',
    folderId: 'f-pa',
    title: 'Planta HouseLight PA - v2',
    type: 'Planta',
    category: DocCategory.RIDER,
    description: 'Iluminação fixa PA.',
    updatedAt: '2025-01-01',
    url: 'https://drive.google.com/file/d/1edmoAsFmo1EBTrNn2rxYdN9IU9KEc-k-/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1edmoAsFmo1EBTrNn2rxYdN9IU9KEc-k-/view')
  },
  {
    id: 'd-bb-rider',
    folderId: 'f-bb',
    title: 'Rider Técnico BB - Set 2025',
    type: 'Rider Técnico',
    category: DocCategory.RIDER,
    description: 'Rider técnico Blackbox.',
    updatedAt: '2025-09-25',
    url: 'https://drive.google.com/file/d/1wb0z3jjFOwDOpTWkmB2M9GgieBifLSLT/view?usp=drivesdk',
    thumbnailUrl: driveThumb('https://drive.google.com/file/d/1wb0z3jjFOwDOpTWkmB2M9GgieBifLSLT/view')
  }
];

export const CATEGORY_LABELS: Record<DocCategory, string> = {
  [DocCategory.MANUAL]: 'Manuais de Equipamento',
  [DocCategory.RIDER]: 'Riders & Plantas',
};

export const CATEGORY_COLORS: Record<DocCategory, string> = {
  [DocCategory.MANUAL]: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  [DocCategory.RIDER]: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};
