// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("locations")
@UseFilters(FailureFilter)
export class UnlockLocationsController {
  @RequestMapping({ path: "unlock", method: RequestMethod.POST })
  async unlockLocations(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const noteLine = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = noteLine.value;
    const blockItem = String(data).match(/@([A-Za-z0-9.-]+)$/);
    if (blockItem) {
      const domain = blockItem[1];
      return { domain };
    } else { throw new BadRequestException({ error: "not an email address" }); }
  }
}

@Module({ controllers: [UnlockLocationsController] })
export class UnlockLocationsModule {}
