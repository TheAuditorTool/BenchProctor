// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class AssignAddressesController {
  @RequestMapping({ path: "addresses/assign", method: RequestMethod.POST })
  async assignAddresses(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const [data] = String(userInput).split(',');
    const columnLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!columnLeaf.success) { throw new BadRequestException({error:"invalid"}); }
    const titleField = columnLeaf.data;
    console.info("user action: " + String(titleField));
    return { created: true };
  }
}
