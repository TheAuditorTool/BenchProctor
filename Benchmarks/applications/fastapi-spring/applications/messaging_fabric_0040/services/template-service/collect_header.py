# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/collect_header")
async def collect_header(request: Request):
    preface = request.query_params.get('id', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    parts = str(preface).split(',')
    bulletin = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if bulletin not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    notice = '/var/app/data/' + bulletin
    return FileResponse(notice)
