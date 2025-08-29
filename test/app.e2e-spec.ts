import {Test} from '@nestjs/testing'
import { AppModule } from '../src/app.module'
import { INestApplication, ValidationPipe } from '@nestjs/common'
//import { Prisma } from 'generated/prisma'
import { PrismaService } from '../src/prisma/prisma.service'
import * as pactum from "pactum"
import { AuthDto } from 'src/auth/dto'
import { EditUserDto } from 'src/user/dto'
import { CreateBookmarkDto, EditBookmarkDto } from 'src/bookmark/dto'

describe('App e2e',() => {
  let app: INestApplication
  let prisma:PrismaService
  beforeAll(async () => {

    const moduleRef = await Test.createTestingModule({
      imports:[AppModule]
    }).compile() 

    app = moduleRef.createNestApplication()
    app.useGlobalPipes(new ValidationPipe(
      
        {
          whitelist:true
        }
      ))

     await app.init()
     await app.listen(3333)
     prisma = app.get(PrismaService)
     await prisma.cleanDB()
     pactum.request.setBaseUrl('http://localhost:3333')
  },10000)

  afterAll(()=>{
    app.close()
  })

  describe('Auth', ()=>{
     const dto:AuthDto = {
            email:"test1@gmail.com",
            password:"1234"
          }
      describe('Signup',()=>{
         it('should signup',()=>{
          return pactum
            .spec()
            .post(
              "/auth/signup"
            )
            .withBody(dto)
            .expectStatus(201)
            .stores('userAt','access_token')
            
        })
         it('should throw if email empty',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signup"
            )
            .withBody({
              password:dto.password
            })
            .expectStatus(400)
        })
         it('should throw if password empty',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signup"
            )
            .withBody({
              email:dto.email
            })
            .expectStatus(400)
        })
         it('should throw if no body provided',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signup"
            )
            .expectStatus(400)
        })       
      })

      describe('Signin',()=>{
        it('should signin',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signin"
            )
            .withBody(dto)
            .expectStatus(201)
            .stores('userAt','access_token') 
        })
         it('should throw if email empty',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signin"
            )
            .withBody({
              password:dto.password
            })
            .expectStatus(400)
        })
         it('should throw if password empty',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signin"
            )
            .withBody({
              email:dto.email
            })
            .expectStatus(400)
        })
         it('should throw if no body provided',()=>{
           return pactum
            .spec()
            .post(
              "/auth/signin"
            )
            .expectStatus(400)
        })     
      })
  })
  describe('User', ()=>{
    describe('Get me',()=>{
      it('should get current user', ()=>{
        return pactum
            .spec()
            .get('/users/me')
            .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
            .expectStatus(200)
      })
    })
    describe('Edit user',()=>{
       it('should edit user', ()=>{
        const dto:EditUserDto={
          firstName:'allo',
          email:'test5@gmail.com',
          lastName:'jan'
        }
        return pactum
            .spec()
            .patch('/users')
            .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
            .withBody(dto)
            .expectStatus(200)
      })
    })
  })
  describe('Bookmarks', ()=>{
     describe('Create bookmark',()=>{
      const dto : CreateBookmarkDto = {
        title:'second bookmark',
        link:'https://gemini.google.com/app/fe8647787642a604?hl=fr'
      }
      it('should create bookmark',()=>{
        return pactum
          .spec()
          .post('/bookmarks')
          .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
          .withBody(dto)
          .expectStatus(201)
          .stores('bookmarkId',"id")
      })
    })
    describe('Get empty bookmarks',()=>{
      it('should get bookmarks', ()=>{
        return pactum
          .spec()
          .get("/bookmarks")
          .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
          .expectStatus(200)
      })
    })
   
    describe('Get bookmark by id',()=>{
      it('should get bookmark by id',()=>{
        return pactum
          .spec()
          .get('/bookmarks/{id}')
          .withPathParams('id','$S{bookmarkId}')
          .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
          .expectStatus(200)
      })
    })
    describe('Edit bookmark by id',()=>{
       const dto:EditBookmarkDto={
          title:'third bookmark',
          link:'test5@gmail.com',
        }
         it('should edit bookmark by id', ()=>{
        return pactum
            .spec()
            .patch('/bookmarks/{id}')
            .withPathParams('id','$S{bookmarkId}')
            .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
            .withBody(dto)
            .expectStatus(200)
      })
    })
    describe('Delete bookmark by id',()=>{
        it('should delete bookmark by id', ()=>{
        return pactum
            .spec()
            .delete('/bookmarks/{id}')
            .withPathParams('id','$S{bookmarkId}')
            .withHeaders({
              Authorization : "Bearer $S{userAt}"
            })
            .expectStatus(200)
      })
    })
  })

})