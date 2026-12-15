# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import io
import json
import numpy as np
from fastapi.responses import JSONResponse
import jsonschema


async def settle_articles(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    parts = []
    for token in str(nested_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
