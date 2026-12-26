import { progress } from "@inertiajs/react";
import { Summary } from "lucide-react";

export const projects = [
    {
        id: 'resima',
        name: 'Resima',
        subtitle: 'Retail Management System',
        status: 'In development',
        color: '#5E1A2E',
        textColor: '#FFFFFF',
        stack: ['React', 'FastAPI', 'PostgreSQL'],
        artwork: '/images/cards/resima.svg',
        details: {
            headline: 'Retail, in one system',
            summary: 'A multi-tenant retail management platform that brings people, operations, reporting and intelligence into one system',
            technologies: ['React', 'Typescript', 'Vite', 'FastAPI', 'PostgreSQL', 'RabbitMQ',],
            problem: 'Retail team work across disconnected tools and lack reliable, real-time operational visibility',
            approach: 'One integrated platform with organization isolation, role-based access and AI-powered intelligence',
            progress: 'Core system foundations are under development',
        },
    },
    {
        id: 'mindcare',
        name: 'Mindcare',
        subtitle: 'AI Wellbeing Companion',
        status: 'Redesign planned',
        color: '#E8D784',
        textColor: '#47381F',
        stack: ['OpenAI', 'RAG', 'IndoBERT'],
        artwork: '/images/cards/mindcare.svg',
        details: {
            headline: 'Making wellbeing more accessible',
            summary: 'An AI-assisted wellbeing companion originally developed as a team project during AI4SGDs Lab 2026',
            technologies: ['OpenAI', 'RAG', 'IndoBERT', 'PostgreSQL', 'Netlify', 'Railway',],
            problem: 'People may struggle to understand and reflect on their emotional wellbeing',
            approach: 'Explore guided journaling self-assessment and AI-assisted reflection',
            progress: 'Original team project completed at the bootcamp stage. Personal redesign planned',
        },
    },
    {
        id: 'typhon',
        name: 'Typhon',
        subtitle: "Open-weight AI Research",
        status: 'Research & planning',
        color: '#F8B595',
        textColor: '#4A2113',
        stack: ['Python', 'PyTorch', 'vLLM'],
        artwork: '/images/cards/typhon.svg',
        details: {
            headline: 'Exploring open-weight intelligence',
            summary: 'A planned research project exploring customizable, self-hosted AI models with a focus on Indonesian-languange applications',
            technologies: ['Python', 'PyTorch', 'Hugging Face', 'PEFT', 'vLLM', 'FastAPI', 'Docker',],
            problem: 'Dependence on external AI services can limit customization and deployment control',
            approach: 'Explore open-weight models, fine-tunning, evaluation and self-hosted inference',
            progress: 'Research and planning. Implementation has not started',
        },
    },
];

export type Project = (typeof projects)[number];