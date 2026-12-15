# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
import json
import jsonschema


router = APIRouter()


async def schedule_programs(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    try:
        data = json.loads(forwarded_host).get('value', forwarded_host)
    except (json.JSONDecodeError, AttributeError):
        data = forwarded_host
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)


router.add_api_route("/programs/schedule", schedule_programs, methods=["POST"])
