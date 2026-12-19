import{Prop, Schema, SchemaFactory} from '@nestjs/mongoose'
import {Document} from 'mongoose';


@Schema({timestamps:true}) //auto created/updated date
export class User {
    //props -> db attributes
    @Prop({required: true, trim:true})

    name: string;

    @Prop(
        {
            required:[true, "Email chaiyo"],
            unique:true,
            trim: true,
            lowercase:true,
        }
    )
    email: string;

    @Prop({required:true,trim:true, minlength:8,maxlength:200})
    password: string;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);