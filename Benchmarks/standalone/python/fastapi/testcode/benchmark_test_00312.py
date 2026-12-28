# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import yaml
import jsonschema


async def rate_locations(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    if note:
        data = note
    else:
        data = ''
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
