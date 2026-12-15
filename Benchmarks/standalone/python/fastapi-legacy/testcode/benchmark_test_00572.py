# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/guests/suspend")
async def suspend_guests(request: Request, req: UserInput):
    json_value = req.payload
    data = ' '.join(str(json_value).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return {"updated": True}
