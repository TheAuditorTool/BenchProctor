// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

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
export class PrioritizeAddressesController {
  @RequestMapping({ path: "addresses/prioritize", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async prioritizeAddresses(@Body() dto: UserInputDto, @Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = dto.payload;
    const data = userInput != null ? userInput : '';
    const sentence = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    const topicUnit = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(sentence);
    res.set("X-Owner", Object.keys(topicUnit ?? {}).length > 0 ? "listed" : "new");
    appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
    return { created: true };
  }
}
