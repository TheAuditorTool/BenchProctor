// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller("vouchers")
@UseFilters(FailureFilter)
export class PrioritizeVouchersController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  async prioritizeVouchers(@Body("item") item: { value?: string }, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const paragraph = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(paragraph)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", paragraph);
    const formText = String(userInput);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const data = formData.payload;
    class PamphletStack {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const extentPanel = new PamphletStack();
    extentPanel.value = String(data);
    const extent = validateSync(extentPanel);
    if (extent.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const passage = extentPanel.value;
    const cell = String(passage);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [PrioritizeVouchersController] })
export class PrioritizeVouchersModule {}
