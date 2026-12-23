# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import functools
import jsonschema


async def publish_discounts(request: Request):
    sample = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    segment_batch = functools.partial(''.join, [str(sample)])
    data = segment_batch()
    cell = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    remark = cell.get(str(data))
    value = remark.upper()
    return JSONResponse({'plan': value}, status_code=200)
