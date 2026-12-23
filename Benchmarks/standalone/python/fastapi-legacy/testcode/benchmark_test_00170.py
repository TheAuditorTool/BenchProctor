# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import defusedxml.ElementTree
import jsonschema


async def notify_warranties(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = ' '.join(str(xml_value).split())
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        request.session['filters'] = requested
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
