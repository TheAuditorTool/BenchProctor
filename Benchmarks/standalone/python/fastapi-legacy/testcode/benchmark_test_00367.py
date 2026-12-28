# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class AlbumSlip(BaseModel):
    payload: str = ''

router = APIRouter()


async def price_contacts(request: Request, req: AlbumSlip):
    section = req.payload
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = '%s' % str(section)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/contacts/price", price_contacts, methods=["POST"])
