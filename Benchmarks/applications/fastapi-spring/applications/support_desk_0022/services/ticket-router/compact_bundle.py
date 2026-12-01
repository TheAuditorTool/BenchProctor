# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from jinja2 import Environment
from app_runtime import db


router = APIRouter()


@router.post("/compact_bundle")
async def compact_bundle(request: Request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')
    page = Environment(autoescape=True).from_string('<div>{{ value|safe }}</div>').render(value=str(snippet))
    return HTMLResponse(page)
