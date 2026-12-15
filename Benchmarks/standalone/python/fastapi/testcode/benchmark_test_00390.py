# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
import jsonschema


async def reschedule_terms(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    parts = []
    for token in str(xml_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
