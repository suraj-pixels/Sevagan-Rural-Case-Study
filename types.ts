import { LucideIcon } from 'lucide-react';

export interface StatCardProps {
  value: string;
  label: string;
  subtext?: string;
  colorClass?: string;
}

export interface BarrierProps {
  icon: LucideIcon;
  title: string;
  quote: string;
  description: string;
  color: string;
}

export interface InnovationProps {
  id: number;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  features: string[];
  color: string;
}

export interface PrincipleProps {
  icon: LucideIcon;
  title: string;
  description: string;
}
