# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class BookletRecord(BaseModel):
    payload: str = ''

async def confirm_clinics(request: Request, req: BookletRecord):
    memo = req.payload
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    content_card = str(memo).split(',')
    data = ' '.join(content_card)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
