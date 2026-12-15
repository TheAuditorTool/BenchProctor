# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
from jinja2 import Environment
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/returns/pin", methods=["POST"])
async def pin_returns(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_returns',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    content = Markup(Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data)))
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))


@router.api_route("/returns/pin/draft", methods=["POST"])
async def store_pin_returns(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_returns', draft))
    return JSONResponse({'saved': True}, status_code=200)
