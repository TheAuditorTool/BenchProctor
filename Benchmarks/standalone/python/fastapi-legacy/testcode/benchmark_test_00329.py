# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/devices/archive")
async def archive_devices(request: Request):
    block = (request.headers.getlist('x-tag') or [''])[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = '%s' % (block,)
    extent_stack = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    part = extent_stack.get(str(data))
    if part is not None:
        value = part.upper()
        return JSONResponse({'plan': value}, status_code=200)
    else:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    return {"updated": True}
