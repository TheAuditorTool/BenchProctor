# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/subscriptions/reconcile")
async def reconcile_subscriptions(request: Request):
    section = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = '%s' % (section,)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
