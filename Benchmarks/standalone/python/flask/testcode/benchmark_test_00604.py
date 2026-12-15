# SPDX-License-Identifier: Apache-2.0
import random
import string
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("create_positions", __name__)


@bp.post("/create", endpoint="positions_create")
def create_positions():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    form = FormData(payload=auth_header)
    data = form.payload
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
