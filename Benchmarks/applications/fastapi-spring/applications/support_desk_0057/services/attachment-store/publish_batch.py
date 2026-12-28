# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/publish_batch")
async def publish_batch(request: Request):
    note = request.headers.get('authorization', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(note).strip()
        case _:
            grievance = str(note)
    parsed = yaml.safe_load(grievance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
