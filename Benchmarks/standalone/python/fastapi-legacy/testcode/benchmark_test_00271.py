# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class DossierLeaf(BaseModel):
    payload: str = ''

async def plan_memberships(request: Request, req: DossierLeaf):
    phrase = req.payload
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = '%s' % str(phrase)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
