# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


async def rank_listings(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    fields = {'value': multipart_value}
    data = fields.get('value', '')
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}


router.add_api_route("/listings/rank", rank_listings, methods=["POST"])
