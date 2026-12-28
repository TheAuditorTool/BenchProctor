# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/pin")
async def pin_events(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    cell = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    content_panel = {'value': '', 'mode': 'plain'} | {'value': cell}
    data = content_panel['value']
    request.session['data'] = str(data)
    return {"updated": True, "threshold": requested}
