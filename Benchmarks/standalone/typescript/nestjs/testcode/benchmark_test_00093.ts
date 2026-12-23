// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class ReopenPayoutsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async reopenPayouts(@Body() dto: UserInputDto, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = dto.payload;
    const card = zod.z.string().safeParse(requestValue);
    const userInput = card.success ? card.data : requestValue;
    const snapshotGroup = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(snapshotGroup)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", snapshotGroup);
    const data = `${userInput}`;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
    ldapClient.on("error", () => {});
    ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
    return { created: true };
  }
}

@Module({ controllers: [ReopenPayoutsController] })
export class ReopenPayoutsModule {}
