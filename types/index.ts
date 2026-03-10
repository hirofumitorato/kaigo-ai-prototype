export type FormField = {
  id: string;
  label: string;
  type: 'text' | 'date' | 'textarea' | 'select';
  required: boolean;
  options?: string[];
  aiHint: string;
};

export type FormTemplate = {
  id: string;
  name: string;
  category: 'meeting' | 'care_record' | 'internal' | 'manual';
  fields: FormField[];
  outputFormats: ('excel' | 'word')[];
};

export type SessionData = {
  templateId: string;
  inputs: {
    voice?: string;
    image?: string;
    file?: string;
    text?: string;
  };
  extractedFields: Record<string, string>;
  confirmedText: string;
};
