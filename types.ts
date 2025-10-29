
export enum ClassificationType {
  SPAM = 'Spam',
  HAM = 'Ham',
}

export interface ClassificationResult {
  classification: ClassificationType;
  reasoning: string;
}
