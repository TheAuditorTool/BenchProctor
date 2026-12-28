# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def enrich_bundle(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    backorder, _sep, _rest = str(snippet).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(backorder))
    return {"updated": True}


router.post("/enrich_bundle")(enrich_bundle)
