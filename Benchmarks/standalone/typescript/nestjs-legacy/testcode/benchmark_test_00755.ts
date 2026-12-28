// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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

@Controller()
@UseFilters(FailureFilter)
export class MergeRatingsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async mergeRatings(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const piece: string[] = [];
    piece.push(String(userInput));
    const data = piece.join("");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const contentSheet = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const clauseField = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const [ivHex, sealedHex, contentItem] = String(data).split(".");
    const remarkExtent = crypto.createHmac("sha256", clauseField).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
    const blockUnit = Buffer.from(contentItem, "hex");
    if (blockUnit.length !== remarkExtent.length || !crypto.timingSafeEqual(blockUnit, remarkExtent)) { throw new BadRequestException({ error: "bad record" }); }
    const opener = crypto.createDecipheriv("aes-256-cbc", contentSheet, Buffer.from(ivHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}

@Module({ controllers: [MergeRatingsController] })
export class MergeRatingsModule {}
