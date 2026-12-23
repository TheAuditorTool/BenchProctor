// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class PriceTripsController {
  @Post()
  async priceTrips(@Headers("origin") origin: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const panel = String(feedQuery ?? "status");
    const sampleBatch = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const title = sampleBatch.get(String(panel));
    if (title === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Feed", title);
    const tile = new Map([["value", String(userInput)]]);
    const data = tile.get("value") ?? "";
    const slot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    const portionLine = { method: "get", url: String(slot), timeout: 5000, maxRedirects: 0 };
    await axios.request(portionLine);
    return { created: true };
  }
}

@Module({ controllers: [PriceTripsController] })
export class PriceTripsModule {}
