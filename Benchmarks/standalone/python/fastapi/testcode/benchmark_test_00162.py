# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.api_route("/loans/notify/{id:path}", methods=["POST"])
async def notify_loans(request: Request, id: str):
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    request.session['data'] = str(data)
    return {"updated": True}
