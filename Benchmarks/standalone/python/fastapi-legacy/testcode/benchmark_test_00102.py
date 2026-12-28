# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


async def rate_wishlists(request: Request):
    outline = request.headers.get('x-custom-header', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    data = '%s' % (outline,)
    exec(str(data))
    return {"updated": True}


router.add_api_route("/wishlists/rate", rate_wishlists, methods=["POST"])
