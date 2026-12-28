// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class ActivateProgramsController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activatePrograms(@Body("item") item: { value?: string }, @Req() req: Request): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const entry: string = String(userInput);
    const quoteLeaf: string[] = [];
    let strip = 0;
    while (strip < entry.length) { quoteLeaf.push(entry.slice(strip, strip + 4096)); strip += 4096; }
    const data: string = quoteLeaf.join('');
    class LogbookPart {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const panelField = new LogbookPart();
    panelField.value = String(data);
    const noteEntry = validateSync(panelField);
    if (noteEntry.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const paragraphGroup = panelField.value;
    Object.assign(req.session, { data: String(paragraphGroup), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}

@Module({ controllers: [ActivateProgramsController] })
export class ActivateProgramsModule {}
