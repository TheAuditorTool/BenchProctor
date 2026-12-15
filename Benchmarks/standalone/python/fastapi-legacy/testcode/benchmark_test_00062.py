# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from dataclasses import dataclass
from fastapi import Form
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

async def unlock_vehicles(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    form = FormData(payload=field_value)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return {"updated": True}
