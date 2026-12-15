# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/audit_policy")
async def audit_policy(request: Request):
    notice = request.headers.get('accept', '')
    parsed = yaml.safe_load(notice)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
