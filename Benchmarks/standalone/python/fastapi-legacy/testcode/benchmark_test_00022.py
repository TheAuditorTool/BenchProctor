# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/rate")
async def rate_events(request: Request):
    clause = (await request.form()).get('multipart_field', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = ','.join(map(str.strip, str(clause).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
