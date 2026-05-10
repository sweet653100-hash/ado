/**
 * Shared TypeScript types for AdO Connected
 */

import type { ReactNode } from 'react';

// === Common ===

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}

// === Content ===

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  href?: string;
}

export interface Insight {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Clinical' | 'Strategy' | 'Digital Health' | 'Network';
  publishedAt: string;
  readTime?: number;
  coverImage?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  outcome?: string;
  coverImage?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  avatar?: string;
}

// === Navigation ===

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}
