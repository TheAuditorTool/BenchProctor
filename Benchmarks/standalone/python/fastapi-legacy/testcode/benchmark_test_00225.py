# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/restore")
async def restore_addresses(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    def normalize(value):
        return value.strip()
    data = normalize(forwarded_host)
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True, "theme": requested}
