# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


async def pin_registrations(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    kind = 'json' if str(path_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(path_value).strip()
        case _:
            data = str(path_value)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/registrations/pin/{id:path}", pin_registrations, methods=["POST"])
