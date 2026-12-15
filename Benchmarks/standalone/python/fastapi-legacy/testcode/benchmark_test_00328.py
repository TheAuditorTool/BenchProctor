# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/budgets/detail")
async def detail_budgets(request: Request, field: str = Form('')):
    field_value = field
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JSONResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
