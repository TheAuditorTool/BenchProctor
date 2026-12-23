# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
import jsonschema


async def hold_pickups(request: Request):
    extent = (await request.body()).decode('utf-8')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': extent}
    data = options['value']
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
