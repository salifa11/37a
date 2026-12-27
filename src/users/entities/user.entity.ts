import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
    timestamps: true,
    collection: 'users',
    toJSON: {
        transform: (_doc, ret: Record<string, unknown>) => {
            delete ret.password;
            return ret;
        },
    },
}) // auto created/updated Date
export class User {
    // Props -> db attributes
    @Prop({ required: true, trim: true })
    fullname: string;

    @Prop(
        { 
            required: [true, "Email chaiyo"],
            unique: true,
            trim: true, 
            lowercase: true,
        }
    )
    email: string;

    @Prop({ required: true, trim: true, minlength: 8, maxlength: 200 })
    password: string;

    @Prop({ default: 'user', enum: ['user', 'admin'] })
    role: string;
    
}


export type UserDocument = User & Document; // Model
export const UserSchema = SchemaFactory.createForClass(User); // Schema/Table 