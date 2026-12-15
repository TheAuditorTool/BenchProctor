# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_record")
async def annotate_record(request: Request):
    snippet = request.headers.get('x-forwarded-host', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    note = '%s' % str(snippet)
    parsed = json.loads(note)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
