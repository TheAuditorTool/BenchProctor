# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import re
import jsonschema


async def submit_departments(request: Request):
    element = request.headers.get('accept', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(element), re.DOTALL).group(1)
    count = int(str(data))
    topic_leaf = count * 4096
    if not 0 <= topic_leaf <= 2147483647:
        return JSONResponse({'error': 'buffer too large'}, status_code=400)
    buffer = np.zeros(np.int32(topic_leaf), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)
