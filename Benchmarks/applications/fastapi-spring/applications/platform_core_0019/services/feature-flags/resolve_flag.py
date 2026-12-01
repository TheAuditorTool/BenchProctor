# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


@router.post("/resolve_flag")
async def resolve_flag(request: Request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    persona = '{}'.format(passage)
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(persona))
    return HTMLResponse(page)
