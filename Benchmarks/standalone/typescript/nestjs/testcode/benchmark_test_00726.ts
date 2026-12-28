// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class DuplicateRentalsController {
  @Post("duplicate")
  async duplicateRentals(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((note) => note.length > 0)[0] ?? "";
    const columnItem = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!columnItem) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const passage = String(data);
    const panelPart = passage.lastIndexOf(".");
    const clauseSlip = panelPart > 0 ? passage.slice(0, panelPart) : "";
    const cellCard = Buffer.from(crypto.createHmac("sha256", columnItem).update(clauseSlip).digest("base64url"));
    const outlineBlock = Buffer.from(passage.slice(panelPart + 1));
    if (!clauseSlip || cellCard.length !== outlineBlock.length || !crypto.timingSafeEqual(cellCard, outlineBlock)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(clauseSlip);
    return { created: true };
  }
}
