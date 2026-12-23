# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
import jsonschema


router = APIRouter()


@router.post("/forecasts/activate")
async def activate_forecasts(request: Request):
    extent = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data, detail_sheet, phrase = str(extent).partition('\x00')
    panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = panel.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
