import { SetMetadata } from '@nestjs/common';

export enum RolUsuario {
  ADMIN_SST = 'ADMIN_SST',
  INSTRUCTOR_SST = 'INSTRUCTOR_SST',
  PERSONAL_OPERATIVO = 'PERSONAL_OPERATIVO',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: RolUsuario[]) => SetMetadata(ROLES_KEY, roles);
