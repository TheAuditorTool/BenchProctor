# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


async def assign_trips(request: Request):
    element = request.headers.get('referer', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = [passage_card for passage_card in [element, None] if passage_card is not None][0]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
