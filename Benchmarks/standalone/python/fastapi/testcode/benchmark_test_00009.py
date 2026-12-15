# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.api_route("/prices/unlock", methods=["POST"])
async def unlock_prices(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '%s' % (xml_value,)
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
