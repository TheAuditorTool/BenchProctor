# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/ratings/rate")
async def rate_ratings(request: Request):
    content = request.headers.get('referer', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    data = [topic_sheet for topic_sheet in [content, None] if topic_sheet is not None][0]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
