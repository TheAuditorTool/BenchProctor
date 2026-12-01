# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/verify_config/{id}")
async def verify_config(request: Request, id: str):
    paragraph = request.path_params.get('id', '')
    arrears, _sep, _rest = str(paragraph).partition('\x00')
    parsed = json.JSONDecoder().decode(str(arrears))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
