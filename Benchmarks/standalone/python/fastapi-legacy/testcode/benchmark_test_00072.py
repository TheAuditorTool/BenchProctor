# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse


router = APIRouter()


async def pin_loans(request: Request, id: str):
    paragraph = id
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    try:
        jsonschema.validate(str(paragraph), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session.update({'data': str(paragraph)})
    return {"updated": True}


router.add_api_route("/loans/pin/{id:path}", pin_loans, methods=["POST"])
