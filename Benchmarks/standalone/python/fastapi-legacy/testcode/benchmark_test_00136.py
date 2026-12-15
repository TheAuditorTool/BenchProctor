# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/lessons/hold", methods=["POST"])
async def hold_lessons(request: Request):
    user_id = request.query_params.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(user_id))
    data = buffer.getvalue()
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
