import {Injectable,BadRequestException,UnauthorizedException} from '@nestjs/common';
import {InjectModel} from '@nestjs/mongoose';
import {Model} from 'mongoose';
import {Auth, AuthDocument} from './schems/auth.schema';
import * as bcrypt from 'bcrypt';
import {JwtService} from '@nestjs/jwt';
import {RegisterDto} from "../auth/schems/dto/register.dto";
import {LoginDto} from "../auth/schems/dto/login.dto";
import {RefreshTokenDto} from "../auth/schems/dto/refreshToken-dto";

@Injectable()
export class AuthService{
    constructor(
        @InjectModel(Auth.name) 
        private authModel: Model<AuthDocument>,
        private jwtService: JwtService,
    ){}

    async register(registerDto:RegisterDto){
        
        try{
            const ExistingUser = await this.authModel.findOne({email:registerDto.email});  
            if(ExistingUser){
                throw new BadRequestException('User already exists');
            }
            const hashedPassword = await bcrypt.hash(registerDto.password,10)
            await this.authModel.create({
                name:registerDto.name,
                email:registerDto.email,
                password: hashedPassword
            })
            return {message:'User registered successfully'};
        }catch(error:any){
            throw new BadRequestException(error.message);
        }
   
    }

    async login(loginDto:LoginDto){
        try{
            const User = await this.authModel.findOne({email:loginDto.email});
            if(!User){
                throw new BadRequestException('Invalid credentials');
            }
            const isMatch = await bcrypt.compare(loginDto.password,User.password)
            if(!isMatch){
                throw new UnauthorizedException('Invalid credentials');
            }
            const payload = {sub:User._id,email:User.email};
            const accessToken = this.jwtService.sign(payload,{
                secret:process.env.JWT_ACCESS_SECRET,
                expiresIn:'15m'
            })
            const refreshToken = this.jwtService.sign(payload,{
                secret:process.env.JWT_REFRESH_SECRET,
                expiresIn:'7d'

            })
            User.refreshToken = refreshToken;
            await User.save();
            return {message:"user logged in successfully",
            accessToken,refreshToken
        }
        }catch(error:any){
            throw new BadRequestException(error.message);
        }
       
    }

    async refreshToken(refreshTokenDto:RefreshTokenDto){
        try{
            const payload = this.jwtService.verify(refreshTokenDto.refreshToken,{
                secret:process.env.JWT_REFRESH_SECRET

            })
            const user = await this.authModel.findById(payload.sub);
            if(!user){
                throw new UnauthorizedException('invalif refresh token');
            }
            const payload2 = {sub:user._id,email:user.email};
            const newAccessToken = this.jwtService.sign(payload2,{
                secret:process.env.JWT_ACCESS_SECRET,
                expiresIn:'15m'
            })
            return {accessToken:newAccessToken};
        }catch(error:any){
            throw new UnauthorizedException('Invalid refresh token');
        }

    
    }
    async logout(userID:string){
        try{
            const user = await this.authModel.findById(userID);
            if(!user){
                throw new BadRequestException('User not found');
            }
            user.refreshToken = null;
            await user.save();
            return {message:'User logged out successfully'};
        }catch(error:any){
            throw new BadRequestException(error.message);
        }
    }
    
    
}