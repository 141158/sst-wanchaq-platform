import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'audit_lpdp_consents', timestamps: true })
export class ConsentAuditLog extends Document {
  @Prop({ required: true, index: true })
  usuarioId: string;

  @Prop({ required: true })
  dni: string;

  @Prop({ required: true })
  versionPolitica: string; // Ej: "v1.0-LPDP-29733"

  @Prop({ required: true })
  aceptoTratamientoDatos: boolean;

  @Prop({ required: true })
  aceptoGeolocalizacionPuntual: boolean;

  @Prop({ required: true })
  ipOrigen: string;

  @Prop({ default: Date.now })
  fechaAceptacion: Date;
}

export const ConsentAuditLogSchema = SchemaFactory.createForClass(ConsentAuditLog);
