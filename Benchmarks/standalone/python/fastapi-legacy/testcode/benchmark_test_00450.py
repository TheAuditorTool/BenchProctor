# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


@router.post("/menus/summarize")
async def summarize_menus(request: Request, field: str = Form('')):
    page = field
    data, record_field, subject = str(page).partition('\x00')
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
