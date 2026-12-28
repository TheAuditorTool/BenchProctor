# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import Response
from fastapi.responses import JSONResponse
import jsonschema


async def cancel_suppliers(request: Request):
    cell = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = str(cell).replace('\x00', '')
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(subject_page) <= 32 for subject_page in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = panel.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(data)})
