# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import defusedxml.ElementTree
import jsonschema


async def split_dispatches(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % (multipart_value,)
    defusedxml.ElementTree.fromstring(str(data))
    return {"updated": True}
