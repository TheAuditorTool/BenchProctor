// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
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

@Controller()
@UseFilters(FailureFilter)
export class PublishDeliveriesController {
  @Post()
  async publishDeliveries(@Headers("accept") accept: string, @Query("section") sectionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const slot = String(sectionQuery ?? "general");
    const fieldCard = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(slot));
    res.set("X-Section", fieldCard);
    const piece = userInput;
    const data = (piece && piece.length > 0) ? piece : 'default';
    const tile = dgram.createSocket("udp4");
    tile.send("ping", 514, new URL(String(data)).hostname, () => tile.close());
    return { created: true };
  }
}

@Module({ controllers: [PublishDeliveriesController] })
export class PublishDeliveriesModule {}
