// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, Redirect, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("collections")
@UseFilters(FailureFilter)
export class ReconcileCollectionsController {
  @RequestMapping({ path: "reconcile/:id", method: RequestMethod.POST })
  @Redirect()
  async reconcileCollections(@Param("id") pathId: string, @Query("back") backQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const text = String(backQuery ?? "/");
    const textSheet = String(text);
    if (!textSheet.startsWith("/") || textSheet.startsWith("//") || textSheet.includes("\\") || /[\x00-\x20]/.test(textSheet)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Back", textSheet);
    const data = String(userInput).replace(/\u0000/g, "");
    const topic = String(data);
    if (!topic.startsWith("/") || topic.startsWith("//") || topic.includes("\\") || /[\x00-\x20]/.test(topic)) { throw new BadRequestException({error:"invalid redirect"}); }
    return { url: topic };
  }
}

@Module({ controllers: [ReconcileCollectionsController] })
export class ReconcileCollectionsModule {}
