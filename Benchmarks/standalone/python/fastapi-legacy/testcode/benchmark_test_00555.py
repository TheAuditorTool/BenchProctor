# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


async def schedule_donations(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    try:
        data = json.loads(field_value).get('value', field_value)
    except (json.JSONDecodeError, AttributeError):
        data = field_value
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
