// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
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
export class DetailVendorsController {
  @Post()
  async detailVendors(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption = String(userInput).split(',').filter((sampleUnit) => sampleUnit.length > 0);
    const data = caption.join(' ');
    const entry = path.resolve("/var/app/data", data);
    if (!entry.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(entry, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

@Module({ controllers: [DetailVendorsController] })
export class DetailVendorsModule {}
