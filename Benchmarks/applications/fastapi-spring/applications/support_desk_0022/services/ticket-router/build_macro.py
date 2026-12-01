# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/build_macro")
async def build_macro(request: Request):
    snippet = request.headers.get('origin', '')
    grievance = ' '.join(str(snippet).split())
    parsed = json.JSONDecoder().decode(str(grievance))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
