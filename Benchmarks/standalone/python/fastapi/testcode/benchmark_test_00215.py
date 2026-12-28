# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi.responses import JSONResponse
import json


async def rate_grants(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = ' '.join(str(graphql_var).split())
    items = str(data).split(',')
    fragment = len(items)
    if not 0 <= fragment <= 32767:
        return JSONResponse({'error': 'too many items'}, status_code=400)
    count = np.int16(fragment)
    return JSONResponse({'count': int(count)}, status_code=200)
