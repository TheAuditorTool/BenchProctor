# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
import json
import jsonschema


async def unlock_forecasts(request: Request):
    panel = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    clause_sheet = list(str(panel).split(','))
    topic = []
    while clause_sheet:
        topic.append(clause_sheet.pop(0).strip())
    data = ','.join(topic)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
