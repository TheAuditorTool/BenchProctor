# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
import jsonschema


async def reserve_seasons(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return {"updated": True}
