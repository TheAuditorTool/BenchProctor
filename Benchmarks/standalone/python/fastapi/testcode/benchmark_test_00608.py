# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/stores/unlock")
async def unlock_stores(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
