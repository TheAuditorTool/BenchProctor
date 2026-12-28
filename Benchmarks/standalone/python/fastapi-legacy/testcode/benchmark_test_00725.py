# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/finalize/{id:path}")
async def finalize_rosters(request: Request, id: str):
    phrase = id
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}
