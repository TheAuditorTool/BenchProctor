# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse
import os
import secrets
import jsonschema
from app_runtime import db


def derive_column(panel):
    def collect_group():
        return panel.strip()
    return collect_group

router = APIRouter()


@router.post("/visits/extend")
async def extend_visits(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    topic_leaf = derive_column(field_value)
    data = topic_leaf()
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return JSONResponse({'username': username}, status_code=201)
