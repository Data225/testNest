import { Controller, Delete, Patch, Post, UseGuards,Get,Request, Param, ParseIntPipe, Body } from '@nestjs/common';
import { AuthGuard } from '../auth/guard/auth.guard';
import { BookmarkService } from './bookmark.service';
import { CreateBookmarkDto, EditBookmarkDto } from './dto';

@UseGuards(AuthGuard)
@Controller('bookmarks')
export class BookmarkController {

    constructor(private bookmarkServive:BookmarkService){} 

    @Get()
    getBookmarks(@Request() req){
        const userId = req.user.id
        return this.bookmarkServive.getBookmarks(userId)
    }

    @Get(':id')
    getBookmarkById(@Request() req, @Param('id',ParseIntPipe) bookmarkId:number){
        const userId = req.user.id
        return this.bookmarkServive.getBookmarkById(userId,bookmarkId)
    }

    @Post()
    createBookMark(@Request() req,@Body() dto:CreateBookmarkDto){
        const userId = req.user.id
        return this.bookmarkServive.createBookMark(userId,dto)
    }

   
    @Patch()
    editBookmarkById(@Request() req,@Param('id') bookmarkId:number, @Body() dto:EditBookmarkDto){
        const userId = req.user.id
        return this.bookmarkServive.editBookmarkById(userId,bookmarkId,dto)
    }

    @Delete(':id')
    delecteBookmarkById(@Request() req, @Param('id',ParseIntPipe) bookmarkId:number ){
        const userId = req.user.id
        return this.bookmarkServive.delecteBookmarkById(userId,bookmarkId)
    }
}
