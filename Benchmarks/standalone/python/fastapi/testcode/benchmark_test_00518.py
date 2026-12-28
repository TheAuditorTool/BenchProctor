# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import base64
import jsonschema


router = APIRouter()


@router.api_route("/deliveries/tally", methods=["POST"])
async def tally_deliveries(request: Request):
    sheet = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    clause_sheet = str(sheet).split(',')
    data = ' '.join(clause_sheet)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
