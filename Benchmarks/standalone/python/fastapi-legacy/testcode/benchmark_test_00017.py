# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema


router = APIRouter()


async def finalize_seasons(request: Request):
    ua_value = request.headers.get('user-agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(ua_value))
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return {"updated": True}


router.add_api_route("/seasons/finalize", finalize_seasons, methods=["POST"])
