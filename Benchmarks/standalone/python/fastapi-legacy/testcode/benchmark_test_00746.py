# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/segments/finalize")
async def finalize_segments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    excerpt = {'value': raw_body}
    data = excerpt.get('value', '')
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True, "channel": requested}
