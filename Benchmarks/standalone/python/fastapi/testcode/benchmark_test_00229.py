# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from fastapi.responses import JSONResponse
import re
import jsonschema


async def notify_guests(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(xml_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    return Response(content='name,status\r\n' + str(processed) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
