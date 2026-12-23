# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import json
import numpy as np
from pydantic import create_model


async def restore_wishlists(request: Request):
    section = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    if section:
        data = section
    else:
        data = ''
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            section_entry = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    return JSONResponse({'allocated': int(section_entry)}, status_code=200)
