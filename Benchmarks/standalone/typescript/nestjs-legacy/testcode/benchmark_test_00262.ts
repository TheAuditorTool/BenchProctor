// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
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
export class RestoreContactsController {
  @RequestMapping({ path: "contacts/restore", method: RequestMethod.POST })
  async restoreContacts(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const paragraph = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!paragraph) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const itemEntry = String(userInput);
    const textExtent = itemEntry.lastIndexOf(".");
    const remarkField = textExtent > 0 ? itemEntry.slice(0, textExtent) : "";
    const blockPage = Buffer.from(crypto.createHmac("sha256", paragraph).update(remarkField).digest("base64url"));
    const fragmentStrip = Buffer.from(itemEntry.slice(textExtent + 1));
    if (!remarkField || blockPage.length !== fragmentStrip.length || !crypto.timingSafeEqual(blockPage, fragmentStrip)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(remarkField);
    return { created: true };
  }
}
