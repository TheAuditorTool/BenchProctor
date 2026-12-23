# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/reopen")
async def reopen_suppliers(request: Request):
    remark = request.headers.get('user-agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    paragraph_column = 'json' if str(remark).lstrip().startswith('{') else 'text'
    match paragraph_column:
        case 'json':
            data = str(remark).strip()
        case _:
            data = str(remark)
    notice = yaml.safe_load(data)
    return JSONResponse({'parsed': str(notice)}, status_code=200)
