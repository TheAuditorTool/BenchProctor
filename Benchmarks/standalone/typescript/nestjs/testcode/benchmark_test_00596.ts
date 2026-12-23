// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("badges")
@UseFilters(FailureFilter)
export class CancelBadgesController {
  @RequestMapping({ path: "cancel/:id", method: RequestMethod.POST })
  async cancelBadges(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const cell = zod.z.string().safeParse(requestValue);
    const userInput = cell.success ? cell.data : requestValue;
    function convertBatch(portionGroup: string): string { return portionGroup.normalize("NFC"); }
    const data: string = convertBatch(userInput);
    if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}

@Module({ controllers: [CancelBadgesController] })
export class CancelBadgesModule {}
