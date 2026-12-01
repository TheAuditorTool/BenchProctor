# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/collect_header")
async def collect_header(request: Request):
    citation = request.query_params.get('id', '')
    montage = f'{citation!s}'
    parsed = json.loads(montage)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
