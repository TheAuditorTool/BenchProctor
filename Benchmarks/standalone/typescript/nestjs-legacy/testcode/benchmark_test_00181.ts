// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("milestones")
@UseFilters(FailureFilter)
export class TallyMilestonesController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyMilestones(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const item = userInput;
    const data = (item && item.length > 0) ? item : 'default';
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
    if (!(total >= -2147483648 && total <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { total };
  }
}

@Module({ controllers: [TallyMilestonesController] })
export class TallyMilestonesModule {}
