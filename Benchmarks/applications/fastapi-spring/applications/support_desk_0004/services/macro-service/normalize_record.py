# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_record(request: Request):
    passage = request.headers.get('accept', '')
    kind = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(passage).strip()
        case _:
            grievance = str(passage)
    parsed = json.JSONDecoder().decode(str(grievance))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/normalize_record")(normalize_record)
