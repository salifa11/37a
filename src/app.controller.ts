import { Controller, Get, Param ,Post,Put,Patch,Delete,Body} from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/greet')
  getGreet(){
    return 'Hello greet!';
  }

  @Get('/greet/:name')
  getGreetWithName(@Param('name') name: string){
    return "Hello"+name;
  }
  @Post('/create')
  createData(
    @Body() myData: any)
    {
      const {name, age} = myData;
      return "Created"+name
    }
    @Put('/update/:uuid')
    updateData(
      @Param('uuid') myUuid: string,
      @Body() nayaData: {name: string, age: number})
      {
        const {name, age} = nayaData;
        return {fullName: name, age: age, uuid: myUuid}
      }

    @Delete('/delete/:uuid')
    deleteData(
      @Param('uuid') myUuid: string)
      {
        if(myUuid === '12312'){
        return "Deleted"+myUuid
      }  
        else{
          return "Not Found"
        }
    }

  }