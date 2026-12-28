# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.api_route("/ratings/batch", methods=["POST"])
async def batch_ratings(request: Request):
    detail = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    if detail:
        data = detail
    else:
        data = ''
    segment_unit = {'config.json', 'index.html', 'readme.md'}
    if data not in segment_unit:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
