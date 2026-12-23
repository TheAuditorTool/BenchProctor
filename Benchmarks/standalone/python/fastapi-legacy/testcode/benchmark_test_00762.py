# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


async def estimate_branches(request: Request):
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(sample) <= 32 for sample in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    piece_field = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': piece_field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece_field = _request_doc['value']
    segment = io.StringIO()
    segment.write(str(piece_field))
    data = segment.getvalue()
    quote = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = quote.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})


router.add_api_route("/branches/estimate", estimate_branches, methods=["POST"])
