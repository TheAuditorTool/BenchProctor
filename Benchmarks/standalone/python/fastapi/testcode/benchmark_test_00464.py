# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
from fastapi.responses import JSONResponse
import jsonschema


async def prioritize_teams(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = f'{multipart_value!s}'
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
