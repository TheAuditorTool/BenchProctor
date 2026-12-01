# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import markdown
import bleach
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


@router.post("/build_ledger")
async def build_ledger(request: Request):
    remark = db.fetch_one('SELECT text FROM comments LIMIT 1')
    if remark:
        remittance = remark
    else:
        remittance = ''
    arrears = bleach.clean(markdown.markdown(remittance))
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(arrears))
    return HTMLResponse(page)
