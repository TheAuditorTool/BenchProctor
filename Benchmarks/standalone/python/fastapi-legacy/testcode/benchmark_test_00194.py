# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import bcrypt
from fastapi import Form
from fastapi.responses import JSONResponse
import secrets
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/parcels/reconcile", methods=["POST"])
async def reconcile_parcels(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    pending = list(str(field_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JSONResponse({'username': username}, status_code=201)
