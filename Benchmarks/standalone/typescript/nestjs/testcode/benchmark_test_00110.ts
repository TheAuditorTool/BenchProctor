// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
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

@Controller("forecasts")
@UseFilters(FailureFilter)
export class SubmitForecastsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitForecasts(@Headers("x-custom-header") hdr: string, @Query("topic") topicQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const listing = String(topicQuery ?? "start");
    const recordPage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(listing));
    res.set("X-Topic", recordPage);
    const data = [String(userInput), ""].filter((snapshot) => snapshot.length > 0)[0] ?? "";
    await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}

@Module({ controllers: [SubmitForecastsController] })
export class SubmitForecastsModule {}
