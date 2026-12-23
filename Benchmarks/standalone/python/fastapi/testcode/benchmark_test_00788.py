# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/portfolios/tally", methods=["POST"])
async def tally_portfolios(request: Request):
    element = request.headers.get('accept', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    if element:
        data = element
    else:
        data = ''
    requested = request.query_params.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(slot_record) <= 32 for slot_record in requested):
            return JSONResponse({'error': 'invalid redirect'}, status_code=400)
        request.session['next_step'] = requested
    return Response(headers={'Refresh': '0; url=' + str(data)})
