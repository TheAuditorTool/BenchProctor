# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
import contextvars


chapter_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/notify")
async def notify_suppliers(request: Request):
    remark = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    chapter_page.set(remark)
    data = chapter_page.get()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
