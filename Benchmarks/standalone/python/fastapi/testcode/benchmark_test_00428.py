# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
import defusedxml.sax
import jsonschema


async def schedule_milestones(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    match {'value': xml_value}:
        case {'value': data}:
            pass
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
