# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/activate")
async def activate_quotes(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    os.unlink(checked_path)
    return {"updated": True}
