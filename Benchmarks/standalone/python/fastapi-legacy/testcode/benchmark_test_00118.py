# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re


class BinderStack(BaseModel):
    payload: str = ''

async def settle_shifts(request: Request, req: BinderStack):
    field = req.payload
    data = ' '.join(str(field).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}
