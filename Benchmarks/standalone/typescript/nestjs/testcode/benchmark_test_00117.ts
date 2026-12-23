// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, RequestMapping, RequestMethod, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class TallyGuestsController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async tallyGuests(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const heading = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = heading;
    const stripLeaf = parseFloat(String(data));
    process.stderr.write("user action: " + String(stripLeaf) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [TallyGuestsController] })
export class TallyGuestsModule {}
