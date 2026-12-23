// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("projects")
@UseFilters(FailureFilter)
export class SettleProjectsController {
  @RequestMapping({ path: "settle", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async settleProjects(@Body() dto: UserInputDto, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = dto.payload;
    const text = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(text)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", text);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const processed = isoDompurify.sanitize(String(data));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}

@Module({ controllers: [SettleProjectsController] })
export class SettleProjectsModule {}
