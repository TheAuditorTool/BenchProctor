# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import jsonschema


async def review_carts(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    record = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), record)
    return {"updated": True}
