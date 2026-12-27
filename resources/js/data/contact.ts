export type PlatformId =
    | 'email'
    | 'whatsapp'
    | 'github'
    | 'linkedin'
    | 'fiverr'
    | 'instagram'
    | 'facebook'
    | 'tiktok';

export type PLatformLevel =
    | 'direct'
    | 'professional'
    | 'social'

export interface ContactPlatform {
    id: PlatformId;
    name: string;
    level: PLatformLevel;
    value: string;
    username?: string;
    visible: boolean;
    order: number;
}

export const contactPlatforms:
    ContactPlatform[] = [
        {
            id: 'email',
            name: 'Email',
            level: 'direct',
            value: '',
            visible: true,
            order: 1,
        },
        {
            id: 'whatsapp',
            name: 'Whatsapp',
            level: 'direct',
            value: '',
            visible: true,
            order: 2,
        },
        {
            id: 'github',
            name: 'Github',
            level: 'professional',
            value: '',
            username: '',
            visible: true,
            order: 3,
        },
        {
            id: 'linkedin',
            name: 'LinkedIn',
            level: 'professional',
            value: '',
            username: '',
            visible: true,
            order: 4,
        },
        {
            id: 'fiverr',
            name: 'Fiverr',
            level: 'professional',
            value: '',
            username: '',
            visible: true,
            order: 5,
        },
        {
            id: 'instagram',
            name: 'Instagram',
            level: 'social',
            value: '',
            visible: true,
            order: 6,
        },
        {
            id: 'facebook',
            name: 'Facebook',
            level: 'social',
            value: '',
            visible: true,
            order: 7,
        },
        {
            id: 'tiktok',
            name: 'Tiktok',
            level: 'social',
            value: '',
            visible: true,
            order: 8,
        },
    ];