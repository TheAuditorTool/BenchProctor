# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema


async def submit_surveys(request: Request):
    requested = request.query_params.get('section', 'catalog')
    caption = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = caption.get(str(requested), '/')
    request.session['section'] = requested
    element_block = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': element_block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element_block = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': element_block}
    data = options['value']
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(headers={'Refresh': '0; url=' + str(data)})
