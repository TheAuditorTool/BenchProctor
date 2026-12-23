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

@Controller("inspections")
@UseFilters(FailureFilter)
export class LockInspectionsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async lockInspections(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    function restateLeaf(fragment: string): string { return fragment.normalize("NFC"); }
    const data: string = restateLeaf(userInput);
    nodeSerialize.unserialize(data);
    return { created: true };
  }
}

@Module({ controllers: [LockInspectionsController] })
export class LockInspectionsModule {}
