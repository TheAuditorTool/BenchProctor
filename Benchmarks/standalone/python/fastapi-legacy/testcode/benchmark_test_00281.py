# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.post("/itineraries/submit")
async def submit_itineraries(request: Request):
    excerpt = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data, section_stack, chunk = str(excerpt).partition('\x00')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(notice) <= 32 for notice in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return RedirectResponse(url=str(data))
