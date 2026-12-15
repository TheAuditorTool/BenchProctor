# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def enrich_mapping(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    handshake = '%s' % (phrase,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    paragraph = handshake
    return HTMLResponse('<div>' + str(paragraph) + '</div>')


router.post("/enrich_mapping")(enrich_mapping)
