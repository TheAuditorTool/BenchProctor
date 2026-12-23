// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("courses")
@UseFilters(FailureFilter)
export class PriceCoursesController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async priceCourses(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const sheet = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(sheet))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", sheet);
    const contentRecord: string = String(userInput);
    const element: string[] = [];
    let page = 0;
    while (page < contentRecord.length) { element.push(contentRecord.slice(page, page + 4096)); page += 4096; }
    const data: string = element.join('');
    const fragment = parseFloat(String(data));
    req.app.locals.announcement = String(fragment);
    return { created: true };
  }
}

@Module({ controllers: [PriceCoursesController] })
export class PriceCoursesModule {}
