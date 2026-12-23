# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db
import contextvars


motif_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/lots/hold", methods=["POST"])
async def hold_lots(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    motif_panel.set(user_id)
    data = motif_panel.get()
    requested = request.query_params.get('per_page', '25')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
