# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import numpy as np
from pydantic import create_model


async def tally_vendors(request: Request):
    sentence = (await request.body()).decode('utf-8')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = str(sentence)[:1048576]
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            text_part = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    return JSONResponse({'allocated': int(text_part)}, status_code=200)
