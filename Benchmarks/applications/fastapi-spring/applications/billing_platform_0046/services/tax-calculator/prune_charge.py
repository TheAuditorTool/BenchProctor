# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/prune_charge")
async def prune_charge(request: Request):
    remark = request.headers.get('referer', '')
    remittance = ' '.join(str(remark).split())
    parsed = yaml.safe_load(remittance)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
