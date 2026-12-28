// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class SplitReceiptsController {
  @Post()
  async splitReceipts(@Req() req: Request, @Query("back") backQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const part = String(backQuery ?? "/");
    const subjectCard = String(part);
    if (!subjectCard.startsWith("/") || subjectCard.startsWith("//") || subjectCard.includes("\\") || /[\x00-\x20]/.test(subjectCard)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Back", subjectCard);
    const [data] = String(userInput).split(',');
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}

@Module({ controllers: [SplitReceiptsController] })
export class SplitReceiptsModule {}
