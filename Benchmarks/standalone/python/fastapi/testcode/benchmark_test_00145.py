# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


async def prioritize_ratings(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    def values(item):
        yield item
    data = next(values(field_value))
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for _item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)
