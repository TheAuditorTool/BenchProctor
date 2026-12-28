# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import jsonschema


def recast_tile(record):
    def condense_entry():
        return record.strip()
    return condense_entry

router = APIRouter()


@router.post("/clinics/reconcile")
async def reconcile_clinics(request: Request):
    requested = request.query_params.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    fragment_tile = (await request.body()).decode('utf-8')
    _request_doc = {'value': fragment_tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment_tile = _request_doc['value']
    sheet = recast_tile(fragment_tile)
    data = sheet()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
