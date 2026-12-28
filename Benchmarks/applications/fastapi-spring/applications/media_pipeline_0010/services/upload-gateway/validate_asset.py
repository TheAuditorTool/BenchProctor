# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/validate_asset", methods=["POST"])
async def validate_asset(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if rendition not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    montage = '/var/app/data/' + rendition
    stream = io.FileIO(montage)
    return StreamingResponse(stream, media_type='application/octet-stream')
