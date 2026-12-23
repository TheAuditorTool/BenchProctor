# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import json
import functools
import jsonschema


router = APIRouter()


async def reopen_packages(request: Request):
    part = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    element_unit = functools.partial(''.join, [str(part)])
    data = element_unit()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/packages/reopen", reopen_packages, methods=["POST"])
