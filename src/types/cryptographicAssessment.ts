export type CryptographicAssessmentStatus =
  | 'Not identified'
  | 'Not applicable to prototype'
  | 'Not assessed'

export interface CryptographicAssessmentItem {
  label: string
  status: CryptographicAssessmentStatus
  explanation: string
}

export interface CryptographicImplementationAssessment {
  title: string
  description: string
  implementation: CryptographicAssessmentItem
  library: CryptographicAssessmentItem
  prototypeApplicability: CryptographicAssessmentItem
  productionEnvironment: CryptographicAssessmentItem
  limitations: readonly string[]
}
