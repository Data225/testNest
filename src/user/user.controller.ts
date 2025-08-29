import { Body, Controller, Get, Patch, Req, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../src/auth/guard';
import { EditUserDto } from './dto';
import { UserService } from './user.service';

@UseGuards(AuthGuard)
@Controller('users')
export class UserController {

    constructor(private UserService:UserService){}
    @Get('me')
    getMe(@Request() req){
        //console.log('userInfo : ', req.user)
        return req.user
    }
    @Patch()
    editUser(@Request() req,@Body() dto:EditUserDto){
        const userId =  req.user.id
        console.log("userId : ", userId)
        return this.UserService.editUser(userId,dto)
    }


}
