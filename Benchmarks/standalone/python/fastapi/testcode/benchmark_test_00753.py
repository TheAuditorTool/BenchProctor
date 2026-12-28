# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.api_route("/categories/settle", methods=["POST"])
async def settle_categories(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    for section, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}
