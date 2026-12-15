# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html
import json
from pydantic import create_model


router = APIRouter()


@router.post("/subscriptions/detail")
async def detail_subscriptions(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = '{}'.format(nested_value)
    processed = html.escape(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
