# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


async def extend_dispatches(request: Request):
    remark = request.headers.get('referer', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    memo_group = {'value': remark}
    data = memo_group.get('value', '')
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    quantity = int(data)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
