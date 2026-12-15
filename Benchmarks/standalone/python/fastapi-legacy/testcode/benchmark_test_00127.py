# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import hmac
from fastapi import Form
from fastapi.responses import JSONResponse
import secrets
import jsonschema
from app_runtime import db


router = APIRouter()


async def notify_rosters(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': field_value}
    data = options['value']
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JSONResponse({'username': username}, status_code=201)


router.add_api_route("/rosters/notify", notify_rosters, methods=["POST"])
