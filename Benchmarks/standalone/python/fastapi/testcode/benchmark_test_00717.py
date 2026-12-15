# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import functools
from pathlib import Path


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/itineraries/settle")
async def settle_itineraries(request: Request, req: UserInput):
    json_value = req.payload
    assemble = functools.partial(''.join, [str(json_value)])
    data = assemble()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return {"updated": True}
