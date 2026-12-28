# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
import re
import jsonschema


router = APIRouter()


async def prune_article(request: Request):
    transcript = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    byline = re.fullmatch(r'(.*)', str(transcript), re.DOTALL).group(1)
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    stream = io.FileIO(addendum)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.post("/prune_article")(prune_article)
