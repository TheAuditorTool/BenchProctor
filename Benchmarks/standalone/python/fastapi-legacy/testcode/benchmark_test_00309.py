# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def reserve_addresses(request: Request):
    caption = request.headers.get('accept', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    def condense_panel(portion_leaf):
        return portion_leaf.strip()
    data = condense_panel(caption)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(chunk_block) <= 32 for chunk_block in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    return Response(headers={'Refresh': '0; url=' + str(data)})


router.add_api_route("/addresses/reserve", reserve_addresses, methods=["POST"])
