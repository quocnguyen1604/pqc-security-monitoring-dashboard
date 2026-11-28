import type { CryptographicImplementationAssessment } from '../types/cryptographicAssessment'

export const cryptographicImplementationAssessment: CryptographicImplementationAssessment = {
  title: 'Cryptographic implementation assessment',
  description: 'Repository-level review of what this dashboard implements. This is not a vulnerability scan or a production security assessment.',
  implementation: {
    label: 'Actual ML-KEM implementation',
    status: 'Not identified',
    explanation: 'No ML-KEM key generation, encapsulation, decapsulation, key storage, or encrypted communication was identified in the inspected prototype repository.',
  },
  library: {
    label: 'Cryptographic library',
    status: 'Not identified',
    explanation: 'No relevant implementation library was identified in the inspected dependency tree.',
  },
  prototypeApplicability: {
    label: 'Prototype vulnerability applicability',
    status: 'Not applicable to prototype',
    explanation: 'The reported decapsulation timing issue does not apply to cryptographic operations that this prototype does not perform.',
  },
  productionEnvironment: {
    label: 'External production environment',
    status: 'Not assessed',
    explanation: 'Production systems are outside this repository review; their implementations and versions have not been assessed here.',
  },
  limitations: [
    'This dashboard does not detect timing side-channel attacks.',
    'It cannot verify secret-key recovery or actual traffic decryption.',
    'It cannot determine whether an external production system is vulnerable.',
    'It is not a live security monitoring or vulnerability scanning system.',
  ],
}
