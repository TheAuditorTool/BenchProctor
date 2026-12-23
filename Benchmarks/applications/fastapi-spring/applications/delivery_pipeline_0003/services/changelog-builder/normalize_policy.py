# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def normalize_policy(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    headline = '{}'.format(caption)
    base_dir = '/var/app/data'
    notice = os.path.realpath(os.path.join(base_dir, headline))
    if not notice.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    stream = io.FileIO(notice)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/normalize_policy")(normalize_policy)
