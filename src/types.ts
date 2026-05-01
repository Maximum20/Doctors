/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Doctor {
  id: string;
  name: string;
  surname: string;
  role: string;
  department: string;
  initials: string;
  bio: string;
  image: string;
  experience: string;
  specializations: string[];
  education: string;
  achievements: string;
  color: string;
}

export type Specialty = 'all' | 'radiation-oncologist' | 'radiologist' | 'senior-nurse';
