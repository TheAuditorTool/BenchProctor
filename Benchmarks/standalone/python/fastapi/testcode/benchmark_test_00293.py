# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


async def show_carriers(request: Request):
    draft = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = str(draft).replace('\x00', '')
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(excerpt_entry) <= 32 for excerpt_entry in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    return Response(status_code=302, headers={'Location': str(data)})
