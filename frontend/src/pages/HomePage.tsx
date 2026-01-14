import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircleIcon, ClockIcon, DocumentIcon, EnvelopeIcon, EyeIcon, MapPinIcon, SignalIcon, ArrowPathIcon, ShieldCheckIcon, ArrowDownTrayIcon, ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import axios from 'axios';
import PaymentForm from '../components/PaymentForm';
import PaymentLogos from '../components/PaymentLogos';

interface CompanyData {
  cui: string;
  name: string;
  address: string;
  registrationNumber: string;
  phone: string;
  postalCode: string;
  status: string;
}

// Opțiuni pentru scop document
const documentPurposeOptions = [
  { value: '', label: 'Scop document' },
  { value: 'informare', label: 'Informare' },
  { value: 'fonduri_imm', label: 'Fonduri IMM' },
  { value: 'insolventa', label: 'Insolvență' },
  { value: 'inspectoratul_general_pentru_imigrari', label: 'Inspectoratul General pentru Imigrări' },
  { value: 'casa_nationala_de_asigurari_de_sanatate', label: 'Casa Națională de Asigurări de Sănătate' },
  { value: 'licitatie', label: 'Licitatie' },
  { value: 'notar', label: 'Notar' },
  { value: 'banca', label: 'Bancă' },
  { value: 'autorizare', label: 'Autorizare' },
  { value: 'instanta', label: 'Instanță' },
  { value: 'clasificare_turism', label: 'Clasificare Turism' },
  { value: 'inmatriculare_auto', label: 'Înmatriculare Auto' },
  { value: 'autoritate_publica', label: 'Autoritate Publică' },
  { value: 'anaf', label: 'ANAF' },
  { value: 'apia', label: 'APIA' },
  { value: 'altele', label: 'Altele (completare manuală)' },
];

// Opțiuni pentru tip extras
const extractTypeOptions = [
  { value: '', label: 'Tip document' },
  { value: 'situatie_la_zi', label: 'Situatie la zi - 165 lei' },
  { value: 'raport_istoric', label: 'Raport istoric - 247 lei' },
];

// Opțiuni pentru prefixe de țară
const countryCodes = [
  { code: '+40', country: 'RO', label: 'România (+40)' },
  { code: '+1', country: 'US', label: 'SUA/Canada (+1)' },
  { code: '+44', country: 'GB', label: 'Regatul Unit (+44)' },
  { code: '+49', country: 'DE', label: 'Germania (+49)' },
  { code: '+33', country: 'FR', label: 'Franța (+33)' },
  { code: '+39', country: 'IT', label: 'Italia (+39)' },
  { code: '+34', country: 'ES', label: 'Spania (+34)' },
  { code: '+32', country: 'BE', label: 'Belgia (+32)' },
  { code: '+31', country: 'NL', label: 'Olanda (+31)' },
  { code: '+41', country: 'CH', label: 'Elveția (+41)' },
  { code: '+43', country: 'AT', label: 'Austria (+43)' },
  { code: '+36', country: 'HU', label: 'Ungaria (+36)' },
  { code: '+359', country: 'BG', label: 'Bulgaria (+359)' },
  { code: '+381', country: 'RS', label: 'Serbia (+381)' },
  { code: '+385', country: 'HR', label: 'Croația (+385)' },
  { code: '+386', country: 'SI', label: 'Slovenia (+386)' },
  { code: '+420', country: 'CZ', label: 'Cehia (+420)' },
  { code: '+421', country: 'SK', label: 'Slovacia (+421)' },
  { code: '+48', country: 'PL', label: 'Polonia (+48)' },
  { code: '+7', country: 'RU', label: 'Rusia (+7)' },
];

const HomePage = () => {
  const location = useLocation();
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Verificăm dacă venim de la PaymentPage și restauram datele
  useEffect(() => {
    const locationState = location.state as any;
    if (locationState?.returnFromPayment) {
      // Restauram toate datele din sessionStorage
      const savedFormData = sessionStorage.getItem('homePageFormData');
      if (savedFormData) {
        try {
          const formData = JSON.parse(savedFormData);
          console.log('Restoring form data from sessionStorage:', formData);
          
          // Restauram toate datele formularului
          if (formData.companyData) setCompanyData(formData.companyData);
          if (formData.cui) setCui(formData.cui || formData.companyData?.cui || '');
          if (formData.documentType) {
            setDocumentType(formData.documentType);
            setSelectedDocumentType(formData.documentType);
          }
          if (formData.documentPurpose) setDocumentPurpose(formData.documentPurpose);
          if (formData.extractType) setExtractType(formData.extractType);
          if (formData.billingType) setBillingType(formData.billingType);
          if (formData.billingCui) setBillingCui(formData.billingCui);
          if (formData.billingCompanyData) setBillingCompanyData(formData.billingCompanyData);
          if (formData.billingFormData) setBillingFormData(formData.billingFormData);
          if (formData.contactData) setContactData(formData.contactData);
          if (formData.phoneCountryCode) setPhoneCountryCode(formData.phoneCountryCode);
          
          // Restauram step-ul
          if (formData.step) {
            setStep(formData.step);
          } else if (locationState.step) {
            setStep(locationState.step);
          }
        } catch (error) {
          console.error('Error restoring form data:', error);
        }
      } else {
        // Dacă nu avem date salvate, doar restauram step-ul
        if (locationState.step) {
          setStep(locationState.step);
        }
      }
      
      // Scroll la secțiunea de comandă
      setTimeout(() => {
        const element = document.getElementById('comanda');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      setIsInitialized(true);
      // Ștergem state-ul din location pentru a nu păstra datele la refresh
      window.history.replaceState({}, document.title);
    } else if (!isInitialized) {
      // Dacă nu venim de la PaymentPage, resetăm totul (la refresh sau navigare normală)
      // Ștergem orice date salvate
      sessionStorage.removeItem('paymentPageData');
      sessionStorage.removeItem('homePageFormData');
      setIsInitialized(true);
    }
  }, [location.state, isInitialized]);

  // Order form state
  const [step, setStep] = useState(1);
  const [searchType, setSearchType] = useState<'cui' | 'cnp'>('cui');
  const [cui, setCui] = useState('');
  const [loading, setLoading] = useState(false);
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [error, setError] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [selectedDocumentType, setSelectedDocumentType] = useState('');
  const [documentPurpose, setDocumentPurpose] = useState(''); // Pentru Certificat Constatat
  const [extractType, setExtractType] = useState(''); // Pentru Beneficiari Reali
  const [orderId, setOrderId] = useState<number | null>(null);
  const [documentPurposeOpen, setDocumentPurposeOpen] = useState(false);
  const [extractTypeOpen, setExtractTypeOpen] = useState(false);
  const [contactData, setContactData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [phoneCountryCode, setPhoneCountryCode] = useState('+40'); // Default: România
  const [contactError, setContactError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [phoneCountryCodeOpen, setPhoneCountryCodeOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isPdfModalClosing, setIsPdfModalClosing] = useState(false);
  const [isPdfModalOpening, setIsPdfModalOpening] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [pdfType, setPdfType] = useState<'company' | 'individual' | 'beneficiari_reali_company' | 'beneficiari_reali_individual' | 'istoric_company'>('company');

  // Sync selectedDocumentType with documentType when documentType is set
  useEffect(() => {
    if (documentType && !selectedDocumentType) {
      setSelectedDocumentType(documentType);
    }
  }, [documentType, selectedDocumentType]);
  
  // Billing form state - moved to HomePage to persist data
  const [billingType, setBillingType] = useState<'company' | 'other_company' | 'individual'>('company');
  const [billingCui, setBillingCui] = useState('');
  const [billingCompanyData, setBillingCompanyData] = useState<CompanyData | null>(null);
  const [billingCuiLoading, setBillingCuiLoading] = useState(false);
  const [billingCuiError, setBillingCuiError] = useState('');
  const [billingFormData, setBillingFormData] = useState({
    firstName: '',
    lastName: '',
  });

  const handleSearch = async () => {
    if (!cui || !/^\d+$/.test(cui)) {
      setError('CUI invalid. Te rugăm să introduci un CUI valid format doar din cifre.');
      setCompanyData(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/search', { cui });
      if (response.data.success && response.data.data) {
        setCompanyData(response.data.data);
        setError(''); // Clear any previous errors
        // Trecem automat la pasul 2 când firma este găsită
        setTimeout(() => {
          setStep(2);
        }, 500); // Mic delay pentru UX mai bun
      } else {
        setError(response.data?.error || 'CUI-ul introdus nu a fost găsit în baza de date ANAF. Te rugăm să verifici și să încerci din nou.');
        setCompanyData(null);
      }
    } catch (err: any) {
      console.error('Search error:', err);
      const errorMessage = err.response?.data?.error || 'Eroare la căutare';
      setError(errorMessage);
      setCompanyData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCuiChange = (value: string) => {
    setCui(value);
    // Resetăm eroarea și datele când utilizatorul modifică CUI-ul
    if (error) {
      setError('');
    }
    if (companyData) {
      setCompanyData(null);
    }
  };

  const handleBillingCuiSearch = async () => {
    if (!billingCui || !/^\d+$/.test(billingCui)) {
      setBillingCuiError('CUI invalid. Te rugăm să introduci un CUI valid format doar din cifre.');
      setBillingCompanyData(null);
      return;
    }

    setBillingCuiLoading(true);
    setBillingCuiError('');

    try {
      const response = await axios.post('/api/search', { cui: billingCui });
      if (response.data.success && response.data.data) {
        setBillingCompanyData(response.data.data);
        setBillingCuiError('');
      } else {
        setBillingCuiError(response.data?.error || 'CUI-ul introdus nu a fost găsit în baza de date ANAF.');
        setBillingCompanyData(null);
      }
    } catch (err: any) {
      console.error('Billing CUI search error:', err);
      const errorMessage = err.response?.data?.error || 'Eroare la căutare';
      setBillingCuiError(errorMessage);
      setBillingCompanyData(null);
    } finally {
      setBillingCuiLoading(false);
    }
  };

  const handleBillingCuiChange = (value: string) => {
    setBillingCui(value);
    if (billingCuiError) {
      setBillingCuiError('');
    }
    if (billingCompanyData) {
      setBillingCompanyData(null);
    }
  };

  const handleContinueToStep2 = () => {
    if (companyData) {
      setStep(2);
    }
  };

  const handleDocumentSelect = (type: string) => {
    setSelectedDocumentType(type);
  };

  const handleContinueFromStep2 = () => {
    if (selectedDocumentType) {
      setDocumentType(selectedDocumentType);
      setStep(3);
    }
  };

  const handleBillingContinue = () => {
    // Doar validăm și trecem la pasul următor, fără să creăm comanda
    if (billingType === 'other_company' && !billingCompanyData) {
      return; // Nu ar trebui să ajungă aici dacă validarea este corectă
    }
    setStep(4);
  };

  // Validare email
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validare telefon
  const validatePhone = (phone: string, countryCode: string): boolean => {
    // Eliminăm spațiile și caracterele non-numerice (păstrăm doar cifrele)
    const cleanPhone = phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
    
    // Validare în funcție de prefix
    if (countryCode === '+40') {
      // România: 9 cifre (fără prefix)
      return /^[0-9]{9}$/.test(cleanPhone);
    } else if (countryCode === '+1') {
      // SUA/Canada: 10 cifre
      return /^[0-9]{10}$/.test(cleanPhone);
    } else if (countryCode === '+44') {
      // UK: 10-11 cifre
      return /^[0-9]{10,11}$/.test(cleanPhone);
    } else {
      // Pentru alte țări, minim 7 cifre, maxim 15
      return /^[0-9]{7,15}$/.test(cleanPhone);
    }
  };

  const handleEmailChange = (value: string) => {
    setContactData({ ...contactData, email: value });
    if (value && !validateEmail(value)) {
      setEmailError('Email invalid. Te rugăm să introduci un email valid (ex: nume@example.com)');
    } else {
      setEmailError('');
    }
  };

  const handlePhoneChange = (value: string) => {
    // Eliminăm prefixul dacă utilizatorul îl introduce manual
    const cleanValue = value.replace(/^\+[0-9]+\s*/, '').replace(/\s+/g, '');
    setContactData({ ...contactData, phone: cleanValue });
    if (cleanValue && !validatePhone(cleanValue, phoneCountryCode)) {
      if (phoneCountryCode === '+40') {
        setPhoneError('Număr invalid. Te rugăm să introduci un număr românesc valid (9 cifre, ex: 712345678)');
      } else {
        setPhoneError('Număr invalid. Te rugăm să introduci un număr valid.');
      }
    } else {
      setPhoneError('');
    }
  };

  const handleOpenPdfModal = (type: 'company' | 'individual' | 'beneficiari_reali_company' | 'beneficiari_reali_individual' | 'istoric_company' = 'company') => {
    // Resetăm starea de închidere dacă există
    setIsPdfModalClosing(false);
    setIsPdfLoading(true); // Resetăm loading când deschidem modalul
    setPdfType(type); // Setăm tipul PDF-ului
    // Setăm starea de deschidere și deschidem modalul simultan
    setIsPdfModalOpening(true);
    setIsPdfModalOpen(true);
    // Forțăm re-render pentru animație instantanee
    requestAnimationFrame(() => {
      // După ce animația de deschidere se termină, resetăm flag-ul
      setTimeout(() => {
        setIsPdfModalOpening(false);
      }, 300);
    });
  };

  const handleClosePdfModal = () => {
    setIsPdfModalClosing(true);
    setTimeout(() => {
      setIsPdfModalOpen(false);
      setIsPdfModalClosing(false);
    }, 300); // Durata animației de închidere
  };

  const handleContactContinue = () => {
    // Resetăm erorile
    setContactError('');
    setEmailError('');
    setPhoneError('');

    // Validare câmpuri obligatorii
    if (!contactData.firstName || !contactData.lastName) {
      setContactError('Te rugăm să completezi numele și prenumele.');
      return;
    }

    // Validare email
    if (!contactData.email) {
      setEmailError('Email-ul este obligatoriu.');
      return;
    }
    if (!validateEmail(contactData.email)) {
      setEmailError('Email invalid. Te rugăm să introduci un email valid (ex: nume@example.com)');
      return;
    }

    // Validare telefon (dacă este completat)
    if (contactData.phone && !validatePhone(contactData.phone, phoneCountryCode)) {
      if (phoneCountryCode === '+40') {
        setPhoneError('Număr invalid. Te rugăm să introduci un număr românesc valid (9 cifre, ex: 712345678)');
      } else {
        setPhoneError('Număr invalid. Te rugăm să introduci un număr valid.');
      }
      return;
    }

    // Doar trecem la pasul următor, fără să creăm comanda
    setStep(5);
  };

  // Funcție pentru calcularea prețului în funcție de tipul documentului și extractType
  const getDocumentPrice = (docType: string, extract?: string): number => {
    if (docType === 'certificat_beneficiar') {
      return 88;
    }
    if (docType === 'furnizare_info') {
      // Dacă este selectat "Raport istoric", prețul este 247 lei, altfel 165 lei
      if (extract === 'raport_istoric') {
        return 247;
      }
      return 165;
    }
    if (docType === 'certificat_istoric') {
      return 399;
    }
    return 0;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - White Background */}
      <section id="hero" className="py-16 scroll-mt-20 pt-28 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto items-start">
            {/* Left Box - Service Description */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-primary-300 relative flex flex-col h-fit">
              <div className="absolute inset-2 rounded-lg border border-primary-200 pointer-events-none"></div>
              <div className="relative z-10 flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
                Certificat Beneficiar
              </h1>
              <p className="text-gray-600 mb-6 text-center">
                • eliberare documente Registrul Comerțului Online •
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <ClockIcon className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Eliberare automată la orice oră</span>
                </div>
                <div className="flex items-center space-x-3">
                  <EnvelopeIcon className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Pe email și SMS în câteva minute</span>
                </div>
                <div className="flex items-center space-x-3">
                  <DocumentIcon className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Documente oficiale ONRC</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-yellow-500" />
                  <span className="text-gray-700">Fără taxă de urgență</span>
                </div>
                <div className="flex items-center space-x-3">
                  <SignalIcon className="w-5 h-5 text-primary-600" />
                  <span className="text-gray-700">Stare sistem în timp real</span>
                </div>
              </div>

              {/* System Status */}
              <div className="flex items-center space-x-2 mb-6 mt-32">
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
                <span className="text-gray-700 text-sm">
                  Sistem ONRC activ. <strong>Eliberare pe loc</strong>
                </span>
              </div>
              </div>

              {/* Payment Methods - Bottom with delimiter, positioned at bottom */}
              <div className="mt-auto pt-6 border-t border-gray-200 relative z-10">
                <p className="text-sm text-gray-600 mb-3">Plăți acceptate:</p>
                <PaymentLogos />
              </div>
            </div>

            {/* Right Box - Order Form */}
            <div id="comanda" className="bg-white rounded-lg shadow-lg p-8 border-2 border-primary-300 relative scroll-mt-20">
              <div className="absolute inset-2 rounded-lg border border-primary-200 pointer-events-none"></div>
              <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Completează aici</h2>
              
              {/* Step 1 - Always visible */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all ${
                    step >= 1 
                      ? step > 1 
                        ? 'bg-green-500 text-white border-green-600' 
                        : 'bg-primary-600 text-white border-primary-700'
                      : 'bg-gray-200 text-gray-600 border-gray-300'
                  }`}>
                    {step > 1 ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      '1'
                    )}
                  </div>
                  <span className={`text-sm transition-colors ${
                    step >= 1 ? 'text-gray-700 font-medium' : 'text-gray-500'
                  }`}>
                    Alege firma
                  </span>
                </div>
                
                {step === 1 ? (
                  <div className="ml-11">
                    <h3 className="font-semibold text-gray-900 mb-4">1. Alege firma</h3>
                    <div className="flex space-x-3 mb-4">
                      <button
                        onClick={() => setSearchType('cui')}
                        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                          searchType === 'cui'
                            ? 'bg-primary-600 text-white border-2 border-primary-700 shadow-md'
                            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        FIRMĂ/PFA (PE CUI)
                      </button>
                      <button
                        onClick={() => setSearchType('cnp')}
                        className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                          searchType === 'cnp'
                            ? 'bg-primary-600 text-white border-2 border-primary-700 shadow-md'
                            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-300'
                        }`}
                      >
                        PERSOANĂ FIZICĂ (PE CNP)
                      </button>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Completează aici CUI sau CIF *
                      </label>
                      <input
                        type="text"
                        value={cui}
                        onChange={(e) => handleCuiChange(e.target.value)}
                        placeholder="Introdu CUI/CIF"
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-primary-500 transition-all ${
                          error ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-primary-500'
                        }`}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        CUI/CIF pentru care se solicită certificatul
                      </p>
                    </div>
                    {error && (
                      <div className="mb-4 p-3 bg-red-50 border-2 border-red-200 rounded-lg">
                        <p className="text-sm text-red-700 font-medium">{error}</p>
                      </div>
                    )}
                    {!companyData && (
                      <button
                        onClick={handleSearch}
                        disabled={loading || !cui}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Se validează...</span>
                          </>
                        ) : (
                          <>
                            <MagnifyingGlassIcon className="w-5 h-5" />
                            <span>Caută firma</span>
                          </>
                        )}
                      </button>
                    )}
                    {companyData && (
                      <div className="mb-4">
                        <div className="bg-primary-50 border-2 border-primary-200 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900 text-base mb-2">{companyData.name}</p>
                              <p className="text-sm text-gray-700 mb-1">
                                <span className="font-medium">CUI/CIF:</span> {companyData.cui}
                              </p>
                              {companyData.registrationNumber && (
                                <p className="text-sm text-gray-700 mb-1">
                                  <span className="font-medium">Reg.Com.:</span> {companyData.registrationNumber}
                                </p>
                              )}
                              {companyData.address && (
                                <p className="text-sm text-gray-700">
                                  {companyData.address}
                                  {companyData.postalCode && `, ${companyData.postalCode}`}
                                </p>
                              )}
                            </div>
                            <CheckCircleIcon className="w-6 h-6 text-green-600 flex-shrink-0 ml-2" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : step > 1 && companyData ? (
                  <div className="ml-11">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">1. Alege firma</h3>
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="font-semibold text-gray-900 text-sm">{companyData.name}</p>
                      <p className="text-xs text-gray-600">CUI/CIF: {companyData.cui}</p>
                      {companyData.registrationNumber && (
                        <p className="text-xs text-gray-600">Reg.Com.: {companyData.registrationNumber}</p>
                      )}
                      <p className="text-xs text-gray-600">{companyData.address}</p>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 2 - Always visible */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all ${
                    step >= 2 
                      ? step > 2 
                        ? 'bg-green-500 text-white border-green-600' 
                        : 'bg-primary-600 text-white border-primary-700'
                      : 'bg-gray-200 text-gray-600 border-gray-300'
                  }`}>
                    {step > 2 ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      '2'
                    )}
                  </div>
                  <span className={`text-sm transition-colors ${
                    step >= 2 ? 'text-gray-700 font-medium' : 'text-gray-500'
                  }`}>
                    Alege document ONRC
                  </span>
                </div>
                
                {step === 2 && companyData ? (
                  <div className="ml-11">
                    <h3 className="font-semibold text-gray-900 mb-4">2. Alege document ONRC</h3>
                    <div className="space-y-2 mb-6">
                      <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedDocumentType === 'certificat_beneficiar'
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300 bg-white'
                      }`}>
                        <input
                          type="radio"
                          name="documentType"
                          value="certificat_beneficiar"
                          checked={selectedDocumentType === 'certificat_beneficiar'}
                          onChange={(e) => handleDocumentSelect(e.target.value)}
                          className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500 mr-3"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 text-sm">Certificat Constatat</div>
                          <div className="text-xs text-gray-600">88 lei</div>
                        </div>
                      </label>
                      <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedDocumentType === 'furnizare_info'
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300 bg-white'
                      }`}>
                        <input
                          type="radio"
                          name="documentType"
                          value="furnizare_info"
                          checked={selectedDocumentType === 'furnizare_info'}
                          onChange={(e) => handleDocumentSelect(e.target.value)}
                          className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500 mr-3"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 text-sm">Beneficiari Reali</div>
                          <div className="text-xs text-gray-600">
                            {selectedDocumentType === 'furnizare_info' && extractType === 'raport_istoric' 
                              ? '247 lei' 
                              : '165 lei'}
                          </div>
                        </div>
                      </label>
                      <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedDocumentType === 'certificat_istoric'
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300 bg-white'
                      }`}>
                        <input
                          type="radio"
                          name="documentType"
                          value="certificat_istoric"
                          checked={selectedDocumentType === 'certificat_istoric'}
                          onChange={(e) => handleDocumentSelect(e.target.value)}
                          className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500 mr-3"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 text-sm">Constatator cu Istoric</div>
                          <div className="text-xs text-gray-600">399 lei</div>
                        </div>
                      </label>
                    </div>

                    {/* Custom Dropdown pentru Certificat Constatat */}
                    {selectedDocumentType === 'certificat_beneficiar' && (
                      <div className="mb-4 relative">
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Alege scop certificat constatator:
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setDocumentPurposeOpen(!documentPurposeOpen);
                              setExtractTypeOpen(false);
                            }}
                            className={`w-full px-3 py-2.5 text-sm text-left border-2 rounded-lg transition-all flex items-center justify-between ${
                              documentPurpose
                                ? 'border-primary-500 bg-primary-50 text-gray-900'
                                : 'border-gray-300 bg-white text-gray-500 hover:border-primary-400'
                            } ${documentPurposeOpen ? 'border-primary-600 shadow-md' : ''}`}
                          >
                            <span className={documentPurpose ? 'text-gray-900' : 'text-gray-500'}>
                              {documentPurpose 
                                ? documentPurposeOptions.find((opt: { value: string; label: string }) => opt.value === documentPurpose)?.label || documentPurpose
                                : 'Scop document'
                              }
                            </span>
                            <ChevronDownIcon 
                              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                                documentPurposeOpen ? 'transform rotate-180' : ''
                              }`} 
                            />
                          </button>
                          
                          {documentPurposeOpen && (
                            <>
                              <div 
                                className="fixed inset-0 z-10" 
                                onClick={() => setDocumentPurposeOpen(false)}
                              ></div>
                              <div className="absolute z-20 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                                {documentPurposeOptions.map((option: { value: string; label: string }) => (
                                  <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                      setDocumentPurpose(option.value);
                                      setDocumentPurposeOpen(false);
                                    }}
                                    className={`w-full px-3 py-2.5 text-sm text-left hover:bg-primary-50 transition-colors flex items-center justify-between ${
                                      documentPurpose === option.value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700'
                                    } ${option.value === '' ? 'border-b border-gray-200' : ''}`}
                                  >
                                    <span>{option.label}</span>
                                    {documentPurpose === option.value && (
                                      <CheckCircleIcon className="w-4 h-4 text-primary-600" />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Custom Dropdown pentru Beneficiari Reali */}
                    {selectedDocumentType === 'furnizare_info' && (
                      <div className="mb-4 relative">
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Alege tip de extras:
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setExtractTypeOpen(!extractTypeOpen);
                              setDocumentPurposeOpen(false);
                            }}
                            className={`w-full px-3 py-2.5 text-sm text-left border-2 rounded-lg transition-all flex items-center justify-between ${
                              extractType
                                ? 'border-primary-500 bg-primary-50 text-gray-900'
                                : 'border-gray-300 bg-white text-gray-500 hover:border-primary-400'
                            } ${extractTypeOpen ? 'border-primary-600 shadow-md' : ''}`}
                          >
                            <span className={extractType ? 'text-gray-900' : 'text-gray-500'}>
                              {extractType 
                                ? extractTypeOptions.find((opt: { value: string; label: string }) => opt.value === extractType)?.label || extractType
                                : 'Tip document'
                              }
                            </span>
                            <ChevronDownIcon 
                              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                                extractTypeOpen ? 'transform rotate-180' : ''
                              }`} 
                            />
                          </button>
                          
                          {extractTypeOpen && (
                            <>
                              <div 
                                className="fixed inset-0 z-10" 
                                onClick={() => setExtractTypeOpen(false)}
                              ></div>
                              <div className="absolute z-20 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg">
                                {extractTypeOptions.map((option: { value: string; label: string }) => (
                                  <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                      setExtractType(option.value);
                                      setExtractTypeOpen(false);
                                    }}
                                    className={`w-full px-3 py-2.5 text-sm text-left hover:bg-primary-50 transition-colors flex items-center justify-between ${
                                      extractType === option.value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700'
                                    } ${option.value === '' ? 'border-b border-gray-200' : ''}`}
                                  >
                                    <span>{option.label}</span>
                                    {extractType === option.value && (
                                      <CheckCircleIcon className="w-4 h-4 text-primary-600" />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        ← Înapoi
                      </button>
                      <button
                        onClick={handleContinueFromStep2}
                        disabled={
                          !selectedDocumentType || 
                          (selectedDocumentType === 'certificat_beneficiar' && !documentPurpose) ||
                          (selectedDocumentType === 'furnizare_info' && !extractType)
                        }
                        className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                      >
                        Mai departe →
                      </button>
                    </div>
                  </div>
                ) : step > 2 && documentType ? (
                  <div className="ml-11">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">2. Alege document ONRC</h3>
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="font-semibold text-gray-900 text-sm">
                        {documentType === 'certificat_beneficiar' && 'Certificat Constatat - 88 lei'}
                        {documentType === 'furnizare_info' && `Beneficiari Reali - ${getDocumentPrice(documentType, extractType)} lei`}
                        {documentType === 'certificat_istoric' && 'Constatator cu Istoric - 399 lei'}
                      </p>
                      {documentType === 'certificat_beneficiar' && documentPurpose && (
                        <p className="text-xs text-gray-600 mt-1">Scop: {documentPurpose}</p>
                      )}
                      {documentType === 'furnizare_info' && extractType && (
                        <p className="text-xs text-gray-600 mt-1">
                          {extractType === 'situatie_la_zi' && 'Situatie la zi - 165 lei'}
                          {extractType === 'raport_istoric' && 'Raport istoric - 247 lei'}
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 3 - Always visible */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all ${
                    step >= 3 
                      ? step > 3 
                        ? 'bg-green-500 text-white border-green-600' 
                        : 'bg-primary-600 text-white border-primary-700'
                      : 'bg-gray-200 text-gray-600 border-gray-300'
                  }`}>
                    {step > 3 ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      '3'
                    )}
                  </div>
                  <span className={`text-sm transition-colors ${
                    step >= 3 ? 'text-gray-700 font-medium' : 'text-gray-500'
                  }`}>
                    Date de facturare
                  </span>
                </div>
                
                {step === 3 ? (
                  <div className="ml-11">
                    <h3 className="font-semibold text-gray-900 mb-4">3. Date de facturare</h3>
                    <BillingForm
                      companyData={companyData}
                      documentType={documentType}
                      onContinue={handleBillingContinue}
                      formData={billingFormData}
                      setFormData={setBillingFormData}
                      billingType={billingType}
                      setBillingType={setBillingType}
                      billingCui={billingCui}
                      setBillingCui={setBillingCui}
                      billingCompanyData={billingCompanyData}
                      billingCuiLoading={billingCuiLoading}
                      billingCuiError={billingCuiError}
                      onBillingCuiSearch={handleBillingCuiSearch}
                      onBillingCuiChange={handleBillingCuiChange}
                      onBack={() => setStep(2)}
                    />
                  </div>
                ) : step > 3 ? (
                  <div className="ml-11">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">3. Date de facturare</h3>
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-700">Datele de facturare au fost completate</p>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 4 - Always visible */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all ${
                    step >= 4 
                      ? step > 4 
                        ? 'bg-green-500 text-white border-green-600' 
                        : 'bg-primary-600 text-white border-primary-700'
                      : 'bg-gray-200 text-gray-600 border-gray-300'
                  }`}>
                    {step > 4 ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      '4'
                    )}
                  </div>
                  <span className={`text-sm transition-colors ${
                    step >= 4 ? 'text-gray-700 font-medium' : 'text-gray-500'
                  }`}>
                    Date de contact
                  </span>
                </div>
                
                {step === 4 ? (
                  <div className="ml-11">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">4. Date de contact</h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Nume *
                          </label>
                          <input
                            type="text"
                            required
                            value={contactData.lastName}
                            onChange={(e) =>
                              setContactData({ ...contactData, lastName: e.target.value })
                            }
                            placeholder="Nume"
                            className="w-full px-3 py-1.5 text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Prenume *
                          </label>
                          <input
                            type="text"
                            required
                            value={contactData.firstName}
                            onChange={(e) =>
                              setContactData({ ...contactData, firstName: e.target.value })
                            }
                            placeholder="Prenume"
                            className="w-full px-3 py-1.5 text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={contactData.email}
                          onChange={(e) => handleEmailChange(e.target.value)}
                          onBlur={(e) => {
                            if (e.target.value && !validateEmail(e.target.value)) {
                              setEmailError('Email invalid. Te rugăm să introduci un email valid (ex: nume@example.com)');
                            }
                          }}
                          placeholder="email@example.com"
                          className={`w-full px-3 py-1.5 text-sm border-2 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            emailError ? 'border-red-300 focus:border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {emailError && (
                          <p className="mt-1 text-xs text-red-600">{emailError}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Telefon
                        </label>
                        <div className="flex gap-2">
                          {/* Selector prefix țară */}
                          <div className="relative flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setPhoneCountryCodeOpen(!phoneCountryCodeOpen);
                              }}
                              className={`px-3 py-1.5 text-sm border-2 rounded-lg transition-all flex items-center ${
                                phoneCountryCodeOpen
                                  ? 'border-primary-600 bg-primary-50'
                                  : 'border-gray-300 bg-white hover:border-primary-400'
                              }`}
                            >
                              <span className="text-xs font-medium">{phoneCountryCode}</span>
                              <ChevronDownIcon 
                                className={`w-3 h-3 ml-1 text-gray-400 transition-transform duration-200 ${
                                  phoneCountryCodeOpen ? 'transform rotate-180' : ''
                                }`} 
                              />
                            </button>
                            
                            {phoneCountryCodeOpen && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setPhoneCountryCodeOpen(false)}
                                ></div>
                                <div className="absolute z-20 mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto min-w-[200px]">
                                  {countryCodes.map((country: { code: string; country: string; label: string }) => (
                                    <button
                                      key={country.code}
                                      type="button"
                                      onClick={() => {
                                        setPhoneCountryCode(country.code);
                                        setPhoneCountryCodeOpen(false);
                                        // Revalidăm telefonul cu noul prefix
                                        if (contactData.phone) {
                                          handlePhoneChange(contactData.phone);
                                        }
                                      }}
                                      className={`w-full px-3 py-2 text-sm text-left hover:bg-primary-50 transition-colors flex items-center justify-between ${
                                        phoneCountryCode === country.code ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700'
                                      }`}
                                    >
                                      <span>{country.label}</span>
                                      {phoneCountryCode === country.code && (
                                        <CheckCircleIcon className="w-4 h-4 text-primary-600" />
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                          {/* Input telefon */}
                          <div className="flex-1">
                            <input
                              type="tel"
                              value={contactData.phone}
                              onChange={(e) => handlePhoneChange(e.target.value)}
                              onBlur={(e) => {
                                if (e.target.value && !validatePhone(e.target.value, phoneCountryCode)) {
                                  if (phoneCountryCode === '+40') {
                                    setPhoneError('Număr invalid. Te rugăm să introduci un număr românesc valid (10 cifre, ex: 712345678)');
                                  } else {
                                    setPhoneError('Număr invalid. Te rugăm să introduci un număr valid.');
                                  }
                                }
                              }}
                              placeholder={phoneCountryCode === '+40' ? '712345678' : '123456789'}
                              className={`w-full px-3 py-1.5 text-sm border-2 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                                phoneError ? 'border-red-300 focus:border-red-500' : 'border-gray-300'
                              }`}
                            />
                            {phoneError && (
                              <p className="mt-1 text-xs text-red-600">{phoneError}</p>
                            )}
                          </div>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          Format: {phoneCountryCode} {contactData.phone || 'XXXXXXXXXX'}
                        </p>
                      </div>
                    </div>
                    {contactError && (
                      <div className="p-2 bg-red-50 text-red-700 rounded-lg text-xs border border-red-200 mt-3">
                        {contactError}
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        ← Înapoi
                      </button>
                      <button
                        type="button"
                        onClick={handleContactContinue}
                        disabled={
                          !contactData.email || 
                          !contactData.firstName || 
                          !contactData.lastName ||
                          Boolean(emailError) ||
                          Boolean(contactData.phone && phoneError) ||
                          !validateEmail(contactData.email) ||
                          Boolean(contactData.phone && !validatePhone(contactData.phone, phoneCountryCode))
                        }
                        className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                      >
                        Mai departe →
                      </button>
                    </div>
                  </div>
                ) : step > 4 ? (
                  <div className="ml-11">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">4. Date de contact</h3>
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-xs text-gray-700">Solicitant: {contactData.lastName.toUpperCase()} {contactData.firstName.toUpperCase()}</p>
                      <p className="text-xs text-gray-700">Email: {contactData.email}</p>
                      {contactData.phone && (
                        <p className="text-xs text-gray-700">Telefon: {phoneCountryCode} {contactData.phone}</p>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 5 - Always visible */}
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all ${
                    step >= 5 
                      ? step > 5 
                        ? 'bg-green-500 text-white border-green-600' 
                        : 'bg-primary-600 text-white border-primary-700'
                      : 'bg-gray-200 text-gray-600 border-gray-300'
                  }`}>
                    {step > 5 ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      '5'
                    )}
                  </div>
                  <span className={`text-sm transition-colors ${
                    step >= 5 ? 'text-gray-700 font-medium' : 'text-gray-500'
                  }`}>
                    Plată
                  </span>
                </div>
                
                {step === 5 ? (
                  <div className="ml-11">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm">5. Confirmare și plată</h3>
                    <PaymentForm
                      companyData={companyData}
                      documentType={documentType}
                      documentPurpose={documentPurpose}
                      extractType={extractType}
                      billingType={billingType}
                      billingCui={billingCui}
                      billingCompanyData={billingCompanyData}
                      billingFormData={billingFormData}
                      contactData={contactData}
                      phoneCountryCode={phoneCountryCode}
                      onBack={() => setStep(4)}
                    />
                  </div>
                ) : step > 5 ? (
                  <div className="ml-11">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm">5. Plată</h3>
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-700">Plata a fost procesată cu succes</p>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 6 - Confirmare finală */}
              {step === 6 && (
                <div className="mb-6">
                  <div className="ml-11">
                    <div className="bg-white rounded-lg shadow-xl p-8 text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="w-8 h-8 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">
                        Comandă finalizată cu succes!
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Certificatul va fi generat și trimis pe email în câteva minute.
                      </p>
                      <button
                        onClick={() => {
                          setStep(1);
                          setCui('');
                          setCompanyData(null);
                          setDocumentType('');
                          setSelectedDocumentType('');
                          setDocumentPurpose('');
                          setExtractType('');
                          setOrderId(null);
                          setBillingType('company');
                          setBillingCui('');
                          setBillingCompanyData(null);
                          setBillingFormData({ firstName: '', lastName: '' });
                          setContactData({ firstName: '', lastName: '', email: '', phone: '' });
                        }}
                        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors"
                      >
                        Comandă nouă
                      </button>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer to push prices section down */}
      <div className="h-32"></div>

      {/* Organic Transition from White to Purple */}
      <div className="relative w-full h-20 overflow-hidden pointer-events-none z-10 -mt-20">
        <svg
          className="absolute top-0 w-full h-full"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="whiteToPurpleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#F9FAFB" />
              <stop offset="50%" stopColor="#F3E8FF" />
              <stop offset="70%" stopColor="#E9D5FF" />
              <stop offset="85%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
          {/* Main organic wave - very irregular and natural */}
          <path
            d="M0,0 
               C180,10 320,30 480,25 
               C640,20 720,40 880,32 
               C1040,25 1120,45 1280,37 
               C1360,34 1400,50 1440,55 
               L1440,100 
               L0,100 
               L0,0 Z"
            fill="url(#whiteToPurpleGradient)"
          />
          {/* Secondary organic layer for depth */}
          <path
            d="M0,0 
               C200,15 400,35 560,27 
               C720,20 800,42 960,35 
               C1120,27 1200,47 1360,40 
               L1440,45 
               L1440,100 
               L0,100 
               L0,0 Z"
            fill="#9333EA"
            opacity="0.3"
          />
          {/* Tertiary subtle wave for extra organic feel */}
          <path
            d="M0,5 
               C150,20 350,37 500,30 
               C650,22 750,41 900,33 
               C1050,26 1150,46 1300,38 
               L1440,42 
               L1440,100 
               L0,100 
               L0,5 Z"
            fill="#A855F7"
            opacity="0.2"
          />
        </svg>
      </div>

      {/* Prices Section - Purple Background */}
      <section id="preturi" className="pt-12 pb-20 bg-primary-700 scroll-mt-20 relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-white">Prețuri</h2>
          <p className="text-center text-primary-100 mb-12 text-lg">
            Alege serviciul potrivit pentru nevoile tale
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
            {/* Service Card 1 */}
            <div className="bg-white rounded-lg shadow-xl p-8 hover:shadow-2xl transition-shadow flex flex-col h-full">
              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-primary-600">88</span>
                <span className="text-gray-600 ml-1">lei</span>
              </div>
              <p className="text-center text-sm text-gray-500 mb-6">
                • Eliberare pe loc •
              </p>
              <h3 className="font-semibold mb-4 text-gray-900 text-center">Certificat Constatator</h3>
              <div className="flex-1 mb-6">
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Se eliberează în baza legii <strong>265/2022</strong> (abrogă <strong>26/1990</strong> și <strong>359/2004</strong>).
                </p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Se solicită în relația cu autorități sau instituții și este eliberat în formă detaliată / extinsă.
                </p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Se eliberează pe <strong>CUI</strong> sau pe <strong>CNP</strong>.
                </p>
                <p className="text-xs text-gray-500 mb-4 text-left">
                  Document oficial, emis și semnat electronic de Registrul Comerțului
                </p>
              </div>
              <div className="space-y-2 mb-6">
                <button 
                  onClick={() => handleOpenPdfModal('company')}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 text-sm py-2.5 border border-primary-300 rounded-lg transition-colors bg-white"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span>Vezi model pentru Firmă/PFA (CUI)</span>
                </button>
                <button 
                  onClick={() => handleOpenPdfModal('individual')}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 text-sm py-2.5 border border-primary-300 rounded-lg transition-colors bg-white"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span>Vezi model Persoană Fizică (pe CNP)</span>
                </button>
              </div>
              <button
                onClick={() => {
                  setDocumentType('certificat_beneficiar');
                  document.getElementById('comanda')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors w-full"
              >
                Comandă →
              </button>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-lg shadow-xl p-8 hover:shadow-2xl transition-shadow flex flex-col h-full">
              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-primary-600">165</span>
                <span className="text-gray-600 ml-1">lei</span>
              </div>
              <p className="text-center text-sm text-gray-500 mb-6">
                • Eliberare pe loc •
              </p>
              <h3 className="font-semibold mb-4 text-gray-900 text-center">
                Furnizare Informații Beneficiari Reali
              </h3>
              <div className="flex-1 mb-6">
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Audit și furnizare informații privind Beneficiarii Reali.
                </p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Audit al extrasului oficial din Registru cu privire la respectarea prevederilor Legii <strong>129/2019</strong>. Se auditează <strong>Situație la zi</strong> sau <strong>Raport istoric</strong>.
                </p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Se eliberează pe <strong>CUI</strong> sau pe <strong>CNP</strong>.
                </p>
                <p className="text-xs text-gray-500 mb-4 text-left">
                  Document oficial, emis și semnat electronic de Registrul Comerțului
                </p>
              </div>
              <div className="space-y-2 mb-6">
                <button 
                  onClick={() => handleOpenPdfModal('beneficiari_reali_company')}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 text-sm py-2.5 border border-primary-300 rounded-lg transition-colors bg-white"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span>Vezi model pentru Firmă/PFA (CUI)</span>
                </button>
                <button 
                  onClick={() => handleOpenPdfModal('beneficiari_reali_individual')}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 text-sm py-2.5 border border-primary-300 rounded-lg transition-colors bg-white"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span>Vezi model Persoană Fizică (pe CNP)</span>
                </button>
              </div>
              <button
                onClick={() => {
                  setDocumentType('furnizare_info');
                  document.getElementById('comanda')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors w-full"
              >
                Comandă →
              </button>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-lg shadow-xl p-8 hover:shadow-2xl transition-shadow flex flex-col h-full">
              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-primary-600">399</span>
                <span className="text-gray-600 ml-1">lei</span>
              </div>
              <p className="text-center text-sm text-gray-500 mb-6">
                • Eliberare pe loc •
              </p>
              <h3 className="font-semibold mb-4 text-gray-900 text-center">
                Certificat Constatator cu Istoric
              </h3>
              <div className="flex-1 mb-6">
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Raport Istoric <strong>ONRC</strong>. Cuprinde informații despre toate înregistrările făcute în Registrul Comerțului în dreptul unei firme, prezentate în ordine cronologică și completate cu situația la zi.
                </p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed text-left">
                  Se eliberează doar pe <strong>CUI</strong>.
                </p>
                <p className="text-xs text-gray-500 mb-4 text-left">
                  Document oficial, emis și semnat electronic de Registrul Comerțului
                </p>
              </div>
              <div className="mb-6">
                <button 
                  onClick={() => handleOpenPdfModal('istoric_company')}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 text-sm py-2.5 border border-primary-300 rounded-lg transition-colors bg-white"
                >
                  <EyeIcon className="w-4 h-4" />
                  <span>Vezi model actualizat</span>
                </button>
              </div>
              <button
                onClick={() => {
                  setDocumentType('certificat_istoric');
                  document.getElementById('comanda')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors w-full"
              >
                Comandă →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Organic Transition from Purple to White */}
      <div className="relative w-full h-40 -mb-40 overflow-hidden pointer-events-none z-10">
        <svg
          className="absolute top-0 w-full h-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="purpleToWhiteGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="15%" stopColor="#C084FC" />
              <stop offset="30%" stopColor="#E9D5FF" />
              <stop offset="50%" stopColor="#F3E8FF" />
              <stop offset="70%" stopColor="#F9FAFB" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          {/* Main organic wave - very irregular and natural */}
          <path
            d="M0,0 
               C180,20 320,60 480,50 
               C640,40 720,80 880,65 
               C1040,50 1120,90 1280,75 
               C1360,68 1400,100 1440,110 
               L1440,0 
               L0,0 Z"
            fill="url(#purpleToWhiteGradient)"
          />
          {/* Secondary organic layer for depth */}
          <path
            d="M0,0 
               C200,30 400,70 560,55 
               C720,40 800,85 960,70 
               C1120,55 1200,95 1360,80 
               L1440,90 
               L1440,0 
               L0,0 Z"
            fill="#9333EA"
            opacity="0.3"
          />
          {/* Tertiary subtle wave for extra organic feel */}
          <path
            d="M0,10 
               C150,40 350,75 500,60 
               C650,45 750,82 900,67 
               C1050,52 1150,92 1300,77 
               L1440,85 
               L1440,0 
               L0,0 Z"
            fill="#A855F7"
            opacity="0.2"
          />
        </svg>
      </div>

      {/* B2B Services Section - White Background */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-white rounded-lg shadow-xl p-8 border-2 border-primary-100">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
              Servicii B2B integrate
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Comision negociabil
            </p>

            <div className="space-y-6 max-w-4xl mx-auto">
              {/* Integrare API */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 px-3 py-1 rounded text-sm font-semibold text-gray-700">
                    HTTP
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700">
                      Eliberare Certificate Beneficiar, documente InfoCert și InfoRBR prin API.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <ShieldCheckIcon className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">
                    Garantăm livrarea în cel mai scurt timp, la orice oră.
                  </p>
                </div>
              </div>

              {/* Abonamente */}
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <ArrowPathIcon className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-gray-700">
                      <strong>Periodic</strong> - Garantează deținerea la orice moment a unui Certificat Beneficiar în termenul de valabilitate solicitat de instituțiile partenere.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <ClockIcon className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-gray-700">
                      <strong>Programat</strong> - Garantează eliberarea unui Certificat Beneficiar la o anumită dată, evitând blocajele de la orele de vârf.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bulk */}
              <div className="flex items-start space-x-4">
                <ArrowDownTrayIcon className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-gray-700">
                    <strong>Bulk</strong> - Serviciul Bulk a fost dezvoltat pentru a facilita eliberarea mai multor Certificate Beneficiar deodată, fără alocarea unei resurse umane dedicate, având în vedere faptul că InfoCert permite eliberarea unui singur certificat pe solicitare.
                  </p>
                </div>
              </div>

              {/* Contact Button */}
              <div className="text-center pt-4">
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('openContactModal'));
                  }}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Contactează-ne
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Modal */}
      {(isPdfModalOpen || isPdfModalClosing) && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          style={{
            opacity: isPdfModalClosing ? 0 : 1,
            transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && !isPdfModalClosing) {
              handleClosePdfModal();
            }
          }}
        >
          {/* Modal Content with Animation */}
          <div 
            className="relative w-full h-full max-w-5xl max-h-[90vh] bg-white rounded-lg shadow-2xl overflow-hidden"
            style={{
              transform: isPdfModalClosing 
                ? 'scale(0.75)' 
                : isPdfModalOpening 
                  ? 'scale(0.85)' 
                  : 'scale(1)',
              opacity: isPdfModalClosing ? 0 : isPdfModalOpening ? 0.7 : 1,
              transformOrigin: 'center center',
              transition: isPdfModalOpening 
                ? 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleClosePdfModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              aria-label="Închide"
            >
              <XMarkIcon className="w-6 h-6 text-gray-700" />
            </button>

            {/* PDF Viewer */}
            <div className="w-full h-full overflow-auto bg-white relative">
              {/* Loading Spinner */}
              {isPdfLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white z-20">
                  <div className="flex flex-col items-center space-y-4">
                    <ArrowPathIcon className="w-12 h-12 text-primary-600 animate-spin" />
                    <p className="text-gray-600 text-sm">Se încarcă documentul...</p>
                  </div>
                </div>
              )}
              
              {/* PDF Iframe */}
              <iframe
                src={
                  pdfType === 'company' 
                    ? "/CC_OPENCODE_FULL.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                    : pdfType === 'individual'
                      ? "/CC_PF_FULL.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                      : pdfType === 'beneficiari_reali_company'
                        ? "/BR_OPENCODE_FULL.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                        : pdfType === 'beneficiari_reali_individual'
                          ? "/BR_PF_FULL.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                          : "/CC_ISTORIC_OPENCODE_FULL.pdf#toolbar=0&navpanes=0&scrollbar=1&view=FitH"
                }
                className={`w-full h-full min-h-[800px] border-0 bg-white transition-opacity duration-300 ${
                  isPdfLoading ? 'opacity-0' : 'opacity-100'
                }`}
                title={
                  pdfType === 'company' 
                    ? "Certificat Beneficiar Model - Firmă/PFA" 
                    : pdfType === 'individual'
                      ? "Certificat Beneficiar Model - Persoană Fizică"
                      : pdfType === 'beneficiari_reali_company'
                        ? "Beneficiari Reali Model - Firmă/PFA"
                        : pdfType === 'beneficiari_reali_individual'
                          ? "Beneficiari Reali Model - Persoană Fizică"
                          : "Certificat Beneficiar cu Istoric Model"
                }
                loading="eager"
                onLoad={() => {
                  // Când PDF-ul s-a încărcat, ascundem loading-ul
                  setTimeout(() => {
                    setIsPdfLoading(false);
                  }, 200); // Mic delay pentru smooth transition
                }}
                style={{
                  pointerEvents: 'auto',
                }}
                key={pdfType} // Force re-render when PDF type changes
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Billing Form Component
const BillingForm = ({
  companyData,
  documentType,
  onContinue,
  formData,
  setFormData,
  billingType,
  setBillingType,
  billingCui,
  setBillingCui,
  billingCompanyData,
  billingCuiLoading,
  billingCuiError,
  onBillingCuiSearch,
  onBillingCuiChange,
  onBack,
}: {
  companyData: CompanyData | null;
  documentType: string;
  onContinue: () => void;
  formData: {
    firstName: string;
    lastName: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<{
    firstName: string;
    lastName: string;
  }>>;
  billingType: 'company' | 'other_company' | 'individual';
  setBillingType: React.Dispatch<React.SetStateAction<'company' | 'other_company' | 'individual'>>;
  billingCui: string;
  setBillingCui: React.Dispatch<React.SetStateAction<string>>;
  billingCompanyData: CompanyData | null;
  billingCuiLoading: boolean;
  billingCuiError: string;
  onBillingCuiSearch: () => void;
  onBillingCuiChange: (value: string) => void;
  onBack: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validare pentru "altă firmă" - trebuie să fie validat CUI-ul
    if (billingType === 'other_company' && !billingCompanyData) {
      setError('Te rugăm să validezi CUI-ul firmei pentru facturare.');
      return;
    }

    // Validare pentru "persoană fizică"
    if (billingType === 'individual' && (!formData.firstName || !formData.lastName)) {
      setError('Te rugăm să completezi numele și prenumele.');
      return;
    }

    // Dacă totul este valid, continuăm la pasul următor
    onContinue();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
        <p className="text-xs text-gray-600 mb-2">Alege datele de facturare</p>
        
        {/* Billing Type Selection - Compact Radio Buttons */}
        <div className="space-y-1.5 mb-4">
          <label className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all text-xs ${
            billingType === 'company'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 hover:border-primary-300 bg-white'
          }`}>
            <input
              type="radio"
              name="billingType"
              value="company"
              checked={billingType === 'company'}
              onChange={(e) => setBillingType(e.target.value as 'company')}
              className="w-3 h-3 text-primary-600 border-gray-300 focus:ring-primary-500 mr-2"
            />
            <span className="text-xs text-gray-700">
              Eliberare factură pe <strong>firma din certificat</strong>
            </span>
          </label>
          <label className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all text-xs ${
            billingType === 'other_company'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 hover:border-primary-300 bg-white'
          }`}>
            <input
              type="radio"
              name="billingType"
              value="other_company"
              checked={billingType === 'other_company'}
              onChange={(e) => setBillingType(e.target.value as 'other_company')}
              className="w-3 h-3 text-primary-600 border-gray-300 focus:ring-primary-500 mr-2"
            />
            <span className="text-xs text-gray-700">
              Eliberare factură pe <strong>altă firmă</strong>
            </span>
          </label>
          <label className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all text-xs ${
            billingType === 'individual'
              ? 'border-primary-600 bg-primary-50'
              : 'border-gray-200 hover:border-primary-300 bg-white'
          }`}>
            <input
              type="radio"
              name="billingType"
              value="individual"
              checked={billingType === 'individual'}
              onChange={(e) => setBillingType(e.target.value as 'individual')}
              className="w-3 h-3 text-primary-600 border-gray-300 focus:ring-primary-500 mr-2"
            />
            <span className="text-xs text-gray-700">
              Eliberare factură pe <strong>persoană fizică</strong>
            </span>
          </label>
        </div>

        {/* Conditional Fields based on billingType */}
        {billingType === 'other_company' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                CUI sau CIF facturare *
              </label>
              <input
                type="text"
                value={billingCui}
                onChange={(e) => onBillingCuiChange(e.target.value)}
                placeholder="CUI sau CIF facturare"
                className={`w-full px-3 py-1.5 text-sm border-2 rounded-lg focus:ring-2 focus:ring-primary-500 transition-all ${
                  billingCuiError ? 'border-red-500' : 'border-gray-300'
                }`}
                onKeyPress={(e) => e.key === 'Enter' && onBillingCuiSearch()}
              />
              <p className="text-xs text-gray-500 mt-1">
                CUI/CIF al firmei pe care se eliberează factura
              </p>
            </div>
            {billingCuiError && (
              <div className="p-2 bg-red-50 text-red-700 rounded-lg text-xs border border-red-200">
                {billingCuiError}
              </div>
            )}
            {!billingCompanyData && !billingCuiLoading && (
              <button
                type="button"
                onClick={onBillingCuiSearch}
                disabled={!billingCui || billingCuiLoading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 text-xs"
              >
                {billingCuiLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Căutare...</span>
                  </>
                ) : (
                  <>
                    <MagnifyingGlassIcon className="w-4 h-4" />
                    <span>Caută firma</span>
                  </>
                )}
              </button>
            )}
            {billingCompanyData && (
              <div className="p-2 bg-primary-50 rounded-lg border border-primary-200 text-xs">
                <p className="font-semibold text-gray-900">{billingCompanyData.name}</p>
                <p className="text-gray-600">CUI: {billingCompanyData.cui}</p>
                {billingCompanyData.registrationNumber && (
                  <p className="text-gray-600">Reg.Com.: {billingCompanyData.registrationNumber}</p>
                )}
                <p className="text-gray-600">{billingCompanyData.address}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <CheckCircleIcon className="w-4 h-4 text-green-600" />
                  <span className="text-green-700 text-xs">Firma validată</span>
                </div>
              </div>
            )}
          </>
        )}

        {billingType === 'individual' && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Nume *
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                placeholder="Nume"
                className="w-full px-3 py-1.5 text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Prenume *
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                placeholder="Prenume, Prenume (ex: Ion, Maria)"
                className="w-full px-3 py-1.5 text-sm border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        )}


        {error && (
          <div className="p-2 bg-red-50 text-red-700 rounded-lg text-xs border border-red-200">{error}</div>
        )}
        {error && (
          <div className="p-2 bg-red-50 text-red-700 rounded-lg text-xs border border-red-200">{error}</div>
        )}
        <div className="flex items-center justify-between gap-3 mt-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            ← Înapoi
          </button>
          <button
            type="submit"
            disabled={loading || (billingType === 'other_company' && !billingCompanyData) || (billingType === 'individual' && (!formData.firstName || !formData.lastName))}
            className="flex-1 px-3 py-2 text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            {loading ? 'Se procesează...' : 'Mai departe →'}
          </button>
        </div>
      </form>
  );
};

export default HomePage;
