# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/archive")
async def archive_teams(request: Request, field: str = Form('')):
    field_value = field
    data = f'{field_value!s}'
    parsed = yaml.safe_load(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
