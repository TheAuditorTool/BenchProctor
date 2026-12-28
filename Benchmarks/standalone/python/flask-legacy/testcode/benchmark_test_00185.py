# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("update_workorders", __name__)


@bp.post("/workorders/update")
def update_workorders():
    subject = request.form.get('multipart_field', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    paragraph_field = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match paragraph_field:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
