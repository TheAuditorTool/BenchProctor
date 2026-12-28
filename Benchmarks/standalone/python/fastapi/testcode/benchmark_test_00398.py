# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach
import json
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def unlock_portfolios(request: Request):
    requested = request.query_params.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    if nested_value:
        data = nested_value
    else:
        data = ''
    data = bleach.clean(markdown.markdown(data))
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/portfolios/unlock", unlock_portfolios, methods=["POST"])
