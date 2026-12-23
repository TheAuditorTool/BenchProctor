# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/assign")
async def assign_units(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = str(raw_body).replace('\x00', '')
    note = yaml.safe_load(data)
    return JSONResponse({'parsed': str(note)}, status_code=200)
