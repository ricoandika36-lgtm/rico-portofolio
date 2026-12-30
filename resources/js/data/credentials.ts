export interface Credential {
    id: string;
    name: string;
    issuer: string;
    type: 'Certificate' | 'Licences';
    issuedAt: string;
    expiresAt?: string;
    credentialId?: string;
    verificationUrl?: string;
    imageUrl?: string;
    visible: boolean;
    order: number;
}

export const credentialsEnabled = false;

export const credentials: Credential[] = [];