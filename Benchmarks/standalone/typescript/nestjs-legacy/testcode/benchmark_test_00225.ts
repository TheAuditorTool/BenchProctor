// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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
export class LockPackagesController {
  @Post()
  async lockPackages(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const subject = String(userInput).split(',').filter((fieldColumn) => fieldColumn.length > 0);
    const data = subject.join(' ');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [LockPackagesController] })
export class LockPackagesModule {}
