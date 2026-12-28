# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/clinics/settle", methods=["POST"])
async def settle_clinics(request: Request):
    card = request.headers.get('x-forwarded-host', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    strip_value = lambda v: v.strip()
    data = strip_value(card)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
