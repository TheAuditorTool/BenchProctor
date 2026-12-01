# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/reconcile_report")
async def reconcile_report(request: Request):
    caption = request.cookies.get('session_token', '')
    montage = str(caption).replace('\x00', '')
    parsed = yaml.safe_load(montage)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
