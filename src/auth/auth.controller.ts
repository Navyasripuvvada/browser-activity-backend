import {Controller, Post, Body,UseGuards,Req} from '@nestjs/common';
import {AuthService} from '../auth/auth.services';
import {RegisterDto} from "../auth/schems/dto/register.dto";
import {LoginDto} from "../auth/schems/dto/login.dto";
import {RefreshTokenDto} from "../auth/schems/dto/refreshToken-dto";
import {JwtAuthGuard} from '../auth/gurads/auth.guard';

@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService){}

    @Post('register')
    async register(@Body() registerDto:RegisterDto){
        return this.authService.register(registerDto);
    }
    
    @Post('login')
    async login(@Body() loginDto:LoginDto){
        return this.authService.login(loginDto);
    }

    @Post('refresh-token')
        async refreshToken(@Body() refreshTokenDto:RefreshTokenDto){
            return this.authService.refreshToken(refreshTokenDto);
        }
    
    @Post('logout')
    @UseGuards(JwtAuthGuard)
    async logout(@Req() req){
        return this.authService.logout(req.user.sub);
    }

}