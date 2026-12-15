# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re


class UserInput(BaseModel):
    payload: str = ''

async def publish_prices(request: Request, req: UserInput):
    json_value = req.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(json_value)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = json_value
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
