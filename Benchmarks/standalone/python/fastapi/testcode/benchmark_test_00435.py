# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class ChronicleRecord(BaseModel):
    payload: str = ''

async def reassign_lots(request: Request, req: ChronicleRecord):
    sheet = req.payload
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    subject_strip = list(str(sheet).split(','))
    paragraph = []
    while subject_strip:
        paragraph.append(subject_strip.pop(0).strip())
    data = ','.join(paragraph)
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['theme'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
