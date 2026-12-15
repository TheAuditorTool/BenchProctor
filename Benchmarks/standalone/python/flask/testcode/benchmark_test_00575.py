# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, request, jsonify
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("plan_tours", __name__)


@bp.post("/plan", endpoint="tours_plan")
def plan_tours():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
