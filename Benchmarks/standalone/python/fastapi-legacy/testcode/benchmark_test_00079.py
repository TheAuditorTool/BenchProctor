# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def show_receipts(request: Request):
    caption = (await request.body()).decode('utf-8')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = '{}'.format(caption)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(content_row) <= 32 for content_row in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(status_code=302, headers={'Location': str(data)})


router.add_api_route("/receipts/show", show_receipts, methods=["POST"])
