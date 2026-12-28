// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UsePipes, ValidationPipe, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import * as jsYamlJsTypes from "js-yaml-js-types";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("trips")
@UseFilters(FailureFilter)
export class SubmitTripsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async submitTrips(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const field = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!field) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const snapshotCard = String(data);
    const sentenceColumn = snapshotCard.lastIndexOf(".");
    const columnSheet = sentenceColumn > 0 ? snapshotCard.slice(0, sentenceColumn) : "";
    const memoLine = Buffer.from(crypto.createHmac("sha256", field).update(columnSheet).digest("base64url"));
    const columnBatch = Buffer.from(snapshotCard.slice(sentenceColumn + 1));
    if (!columnSheet || memoLine.length !== columnBatch.length || !crypto.timingSafeEqual(memoLine, columnBatch)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(columnSheet), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}

@Module({ controllers: [SubmitTripsController] })
export class SubmitTripsModule {}
