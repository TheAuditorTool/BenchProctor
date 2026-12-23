# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


async def split_shipments(request: Request):
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(notice) <= 32 for notice in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    draft_line = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': draft_line}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft_line = _request_doc['value']
    excerpt = io.StringIO()
    excerpt.write(str(draft_line))
    data = excerpt.getvalue()
    return Response(headers={'Refresh': '0; url=' + str(data)})


router.add_api_route("/shipments/split", split_shipments, methods=["POST"])
