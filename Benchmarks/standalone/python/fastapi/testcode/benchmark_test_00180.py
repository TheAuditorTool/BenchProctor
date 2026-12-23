# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def suspend_installments(request: Request):
    excerpt = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = ' '.join(str(excerpt).split())
    remark_piece = re.match(r'^[^@]+@([^@]+)$', str(data))
    if remark_piece is not None:
        sentence = remark_piece.group(1)
        return JSONResponse({'domain': sentence}, status_code=200)
    else:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    return {"updated": True}


router.add_api_route("/installments/suspend", suspend_installments, methods=["POST"])
