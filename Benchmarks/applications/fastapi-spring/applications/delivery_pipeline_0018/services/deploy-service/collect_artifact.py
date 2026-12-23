# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
import jsonschema


router = APIRouter()


@router.api_route("/collect_artifact", methods=["POST"])
async def collect_artifact(request: Request):
    headline = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    def normalize(value):
        return value.strip()
    tagline = normalize(headline)
    excerpt = os.path.join('/var/app/data', os.path.basename(tagline))
    stream = io.FileIO(excerpt)
    return StreamingResponse(stream, media_type='application/octet-stream')
