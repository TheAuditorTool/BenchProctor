// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleMilestonesController {
  @Post()
  async settleMilestones(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice: string[] = [];
    const reworkColumn = (captionLeaf: string): void => { notice.push(captionLeaf); };
    String(userInput).split("\n").forEach(reworkColumn);
    const data: string = notice.join("\n");
    const panelUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(data));
    if (!panelUnit.success) { throw new BadRequestException({error:"invalid"}); }
    const contentSheet = panelUnit.data;
    const cell = String(contentSheet);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [SettleMilestonesController] })
export class SettleMilestonesModule {}
