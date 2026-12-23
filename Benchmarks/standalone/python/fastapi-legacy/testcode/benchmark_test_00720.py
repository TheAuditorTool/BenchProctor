# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import json
import functools
import jsonschema


router = APIRouter()


async def merge_venues(request: Request):
    clause = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    heading_strip = functools.partial(''.join, [str(clause)])
    data = heading_strip()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/venues/merge", merge_venues, methods=["POST"])
