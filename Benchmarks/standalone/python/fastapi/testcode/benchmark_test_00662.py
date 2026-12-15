# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
import jsonschema


async def detail_segments(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    for _event, element in etree.iterparse(io.BytesIO(str(multipart_value).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
