# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.post("/archive")
async def archive_courses(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    clause = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    snapshot_batch = {'value': '', 'mode': 'plain'} | {'value': clause}
    data = snapshot_batch['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True, "threshold": requested}
