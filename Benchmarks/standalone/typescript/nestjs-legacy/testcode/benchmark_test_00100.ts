// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import Handlebars from "handlebars";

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
export class PauseLocationsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseLocations(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const portion = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
    const userInput = portion.value;
    const sentenceBatch = userInput;
    const data = (sentenceBatch && sentenceBatch.length > 0) ? sentenceBatch : 'default';
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}

@Module({ controllers: [PauseLocationsController] })
export class PauseLocationsModule {}
