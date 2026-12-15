# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
import jsonschema


router = APIRouter()


async def hold_teams(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    fields = {'value': xml_value}
    data = fields.get('value', '')
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/teams/hold", hold_teams, methods=["POST"])
