# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
import functools
import jsonschema


async def publish_batches(request: Request):
    record = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    content_page = functools.partial(''.join, [str(record)])
    data = content_page()
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
