// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("workorders")
@UseFilters(FailureFilter)
export class SuspendWorkordersController {
  @RequestMapping({ path: "suspend", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async suspendWorkorders(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    function adaptBatch(panel: string): string { return panel.normalize("NFC"); }
    const data: string = adaptBatch(userInput);
    const draftSheet = JSON.parse(data);
    nodeSerialize.serialize(draftSheet);
    return { created: true };
  }
}

@Module({ controllers: [SuspendWorkordersController] })
export class SuspendWorkordersModule {}
