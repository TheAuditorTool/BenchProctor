# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
import jsonschema


router = APIRouter()


async def track_transfers(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': forwarded_host}
    data = options['value']
    return RedirectResponse(url=str(data))


router.add_api_route("/transfers/track", track_transfers, methods=["POST"])
