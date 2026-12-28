# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
import jsonschema


router = APIRouter()


async def publish_config(request: Request):
    phrase = request.query_params.get('id', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    if phrase:
        byline = phrase
    else:
        byline = ''
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    stream = io.FileIO(addendum)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/publish_config", publish_config, methods=["POST"])
