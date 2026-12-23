// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post, Query, Redirect, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class DetailCartsController {
  @Post(":id")
  @Redirect()
  async detailCarts(@Param("id") pathId: string, @Query("back") backQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const caption = String(backQuery ?? "/");
    const fragmentBlock = String(caption);
    if (!fragmentBlock.startsWith("/") || fragmentBlock.startsWith("//") || fragmentBlock.includes("\\") || /[\x00-\x20]/.test(fragmentBlock)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Back", fragmentBlock);
    const data = String(userInput).replace(/\u0000/g, "");
    return { url: data };
  }
}

@Module({ controllers: [DetailCartsController] })
export class DetailCartsModule {}
