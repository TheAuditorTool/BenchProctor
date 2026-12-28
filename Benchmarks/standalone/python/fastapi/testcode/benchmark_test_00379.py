# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/pause")
async def pause_promotions(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = '{}'.format(caption)
    requested = request.query_params.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "tool": requested}
