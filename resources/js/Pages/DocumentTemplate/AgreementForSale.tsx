import React, { useState, useMemo, useRef } from 'react';
import axios from 'axios';
import FormPanel from '../../Components/FormPanel/FormPanel';
import PreviewPanel from '../../Components/PreviewPanel/PreviewPanel';
import { useAgreementData } from '../../hooks/useAgreementData';
import '../../index.css';
import { Edit, FileText, ExternalLink, AlertTriangle, X } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import { mapAgreementFromServer } from '../../utils/mapAgreementFromServer';
import { getAgreementFieldStep } from '../../utils/agreementFieldNavigation';



class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: any, errorInfo: any }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(error: any, errorInfo: any) {
    this.setState({ errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', backgroundColor: '#fdd', color: '#900', height: '100vh', overflow: 'auto' }}>
          <h2>Something went wrong in the React App.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>Click for error details</summary>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo?.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

function MainApp({ projectId, userId, agreement, agreementUrlData }: {
  projectId: string | null;
  userId: string | null;
  agreement: any | null;
  agreementUrlData: string;
}): React.ReactElement {
  
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activeView, setActiveView] = useState<'form' | 'preview'>('form');
  const [activeField, setActiveField] = useState<string | null>(null);
  const [fieldFocusVersion, setFieldFocusVersion] = useState(0);
  const handleFormFieldFocus = (field: string | null) => {
    setActiveField(field);
    setFieldFocusVersion(version => version + 1);
  };
  const [focusRequest, setFocusRequest] = useState<{ field: string } | null>(null);

  const handlePreviewFieldSelect = (field: string) => {
    const step = getAgreementFieldStep(field);
    if (step === undefined) return;
    setActiveStep(step);
    setActiveView('form');
    // A new request also allows repeated clicks on the same preview value.
    setFocusRequest({ field });
  };
  const initialFormData = useMemo(() => mapAgreementFromServer(agreement), [agreement]);
  const { data, updateField, updateNestedField, resetData, resetFields } = useAgreementData(initialFormData);
  const [agreementId, setAgreementId] = useState<number | null>(agreement?.id ?? null);

  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const projectDialogRef = useRef<HTMLDialogElement>(null);

  // Reset saved state whenever user edits any field
  const handleUpdateField = (field: keyof typeof data, value: any) => {
    setIsSaved(false);
    updateField(field, value);
  };

  const handleUpdateNestedField = (parentField: keyof typeof data, field: string, value: any) => {
    setIsSaved(false);
    updateNestedField(parentField, field, value);
  };


  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = { ...data, projectId, userId };

      if (agreementId) {
        const response = await axios.put(`/agreements/${agreementId}`, payload);
        toast.success(response.data.message || "Agreement updated successfully", { autoClose: 3000 });
      } else {
        const response = await axios.post('/agreements', payload);
        if (response.data.success) {
          setAgreementId(response.data.id);
          toast.success(response.data.message || "Agreement saved successfully", { autoClose: 3000 });
          setIsSaved(true);
        }
      }
      setIsSaved(true);
    } catch (err: any) {
      const validationErrors = err.response?.status === 422 ? err.response.data?.errors : undefined;
      const firstError = validationErrors ? Object.values(validationErrors).flat()[0] : undefined;
      toast.error(typeof firstError === 'string' ? firstError : 'Unable to save the agreement. Please try again or contact support.', { autoClose: 5000 });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={`app-container view-${activeView}`}>
      <ToastContainer position="top-center" autoClose={false} closeOnClick={false} />
      <dialog
        ref={projectDialogRef}
        className="project-return-dialog"
        aria-labelledby="project-return-title"
        aria-describedby="project-return-description"
        onClick={event => {
          if (event.target === event.currentTarget) projectDialogRef.current?.close();
        }}
      >
        <div className="project-return-content">
          <button type="button" className="project-return-close" aria-label="Close dialog" onClick={() => projectDialogRef.current?.close()}>
            <X size={20} />
          </button>
          <div className="project-return-icon"><AlertTriangle size={26} /></div>
          <h2 id="project-return-title">Open project documents?</h2>
          <p id="project-return-description">
            The project documents page will open in a new tab. This agreement will stay open with your entries.
            Any unsaved changes will be lost if you close or refresh this agreement tab. Save your agreement before closing it.
          </p>
          <div className="project-return-actions">
            <button type="button" className="project-return-cancel" autoFocus onClick={() => projectDialogRef.current?.close()}>Stay here</button>
            <a
              className="project-return-open"
              href="https://reraonline.kerala.gov.in/Document/Document"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => projectDialogRef.current?.close()}
            >
              Open documents <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </dialog>
      {/* Mobile View Toggle Bar */}
      <div className="view-toggle-bar">
        <button
          className={`toggle-view-btn ${activeView === 'form' ? 'active' : ''}`}
          onClick={() => setActiveView('form')}
        >
          <Edit size={16} /> Edit Details
        </button>
        <button
          className={`toggle-view-btn ${activeView === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveView('preview')}
        >
          <FileText size={16} /> View Document
        </button>
      </div>


      <FormPanel
        onBackToProject={() => projectDialogRef.current?.showModal()}
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        data={data}
        updateField={handleUpdateField}
        updateNestedField={handleUpdateNestedField}
        resetData={resetData}
        resetFields={resetFields}
        setActiveField={handleFormFieldFocus}
        focusRequest={focusRequest}
        onSave={handleSave}
        isSaving={isSaving}
        isSaved={isSaved}
      />
      <PreviewPanel
        uploadUrl={`/agreement-for-sale/${encodeURIComponent(agreementUrlData)}/upload`}
        data={data}
        resetData={resetData}
        activeField={activeField}
        fieldFocusVersion={fieldFocusVersion}
        onFieldSelect={handlePreviewFieldSelect}
        isSaved={isSaved}
      />
    </div>
  );
}

export default function App({ projectId, userId, agreement, agreementUrlData }: {
  projectId: string | null;
  userId: string | null;
  agreement: any | null;
  agreementUrlData: string;
}) {
  return (
    <ErrorBoundary>
      <MainApp projectId={projectId} userId={userId} agreement={agreement} agreementUrlData={agreementUrlData} />
    </ErrorBoundary>
  );
}
 
