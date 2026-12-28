// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { IsString, Matches, validateSync } from "class-validator";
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
export class ShowLoansController {
  @Post()
  async showLoans(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const passage: string[] = [];
    const collectGroup = (segmentUnit: string): void => { passage.push(segmentUnit); };
    String(userInput).split("\n").forEach(collectGroup);
    const data: string = passage.join("\n");
    class NotebookBlock {
      @IsString()
      @Matches(/^[a-zA-Z0-9_.%]+$/)
      value!: string;
    }
    const entry = new NotebookBlock();
    entry.value = String(data);
    const text = validateSync(entry);
    if (text.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const listingSlip = entry.value;
    childProcess.spawn("echo " + listingSlip, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

@Module({ controllers: [ShowLoansController] })
export class ShowLoansModule {}
