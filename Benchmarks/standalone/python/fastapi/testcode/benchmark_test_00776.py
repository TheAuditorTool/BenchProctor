# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class LogbookLeaf(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/benefits/lock", methods=["POST"])
async def lock_benefits(request: Request, req: LogbookLeaf):
    tile = req.payload
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    sentence_extent = list(str(tile).split(','))
    record = []
    while sentence_extent:
        record.append(sentence_extent.pop(0).strip())
    data = ','.join(record)
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['theme'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JSONResponse({'found': bool(matches)}, status_code=200)
