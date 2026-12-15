// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("contracts")
@UseFilters(FailureFilter)
export class PublishContractsController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishContracts(@Body("item") item: { value?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    return res.redirect(303, String(data));
  }
}

@Module({ controllers: [PublishContractsController] })
export class PublishContractsModule {}
