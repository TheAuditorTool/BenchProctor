# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import jsonschema


router = APIRouter()


@router.api_route("/portfolios/detail", methods=["POST"])
async def detail_portfolios(request: Request):
    cell = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    piece_block = functools.partial(''.join, [str(cell)])
    data = piece_block()
    part = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    content = part.get(str(data))
    if content is None:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    value = content.upper()
    return JSONResponse({'plan': value}, status_code=200)
