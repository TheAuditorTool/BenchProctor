# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import xml.etree.ElementTree as ET
import jsonschema
from fastapi.responses import JSONResponse
import json
import re
from app_runtime import db


async def price_shipments(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = '%s' % str(note)
    requested = request.query_params.get('offset', '0')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
