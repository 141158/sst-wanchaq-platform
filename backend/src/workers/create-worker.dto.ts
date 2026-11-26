import { IsEmail, IsEnum, IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export enum AreaMunicipal {
  LIMPIEZA_PUBLICA = 'LIMPIEZA_PUBLICA',
  PARQUES_Y_JARDINES = 'PARQUES_Y_JARDINES',
  OBRAS_PUBLICAS = 'OBRAS_PUBLICAS',
  SERENAZGO = 'SERENAZGO',
  MANTENIMIENTO_VIAS = 'MANTENIMIENTO_VIAS',
}

export class CreateWorkerDto {
  @IsString()
  @Length(8, 8, { message: 'El DNI debe tener exactamente 8 digitos.' })
  @Matches(/^\d{8}$/, { message: 'El DNI solo debe contener digitos numericos.' })
  dni: string;

  @IsEmail({}, { message: 'Ingrese un correo electronico valido.' })
  email: string;

  @IsString()
  @IsNotEmpty()
  nombres: string;

  @IsString()
  @IsNotEmpty()
  apellidos: string;

  @IsEnum(AreaMunicipal, { message: 'Area municipal no valida para Wanchaq.' })
  areaMunicipal: AreaMunicipal;

  @IsString()
  @IsNotEmpty()
  regimenLaboral: string;

  @IsString()
  @IsNotEmpty()
  cargo: string;
}
