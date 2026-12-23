// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("portfolios")
@UseFilters(FailureFilter)
export class LockPortfoliosController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async lockPortfolios(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const passage = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(passage);
    const userInput = passage.value;
    const segmentSheet = String(userInput).split(',').filter((element) => element.length > 0);
    const data = segmentSheet.join(' ');
    const outline = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(data));
    if (!outline.success) { throw new BadRequestException({error:"invalid"}); }
    const entry = outline.data;
    childProcess.execSync("echo " + entry);
    return { created: true };
  }
}

@Module({ controllers: [LockPortfoliosController] })
export class LockPortfoliosModule {}
