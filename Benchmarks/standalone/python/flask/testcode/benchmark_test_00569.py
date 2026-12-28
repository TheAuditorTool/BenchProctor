# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import Blueprint, request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pin_articles", __name__)


@bp.post("/pin", endpoint="articles_pin")
def pin_articles():
    clause = (request.form.getlist('tags') or [''])[0]
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    row_item = {'value': '', 'mode': 'plain'} | {'value': clause}
    data = row_item['value']
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
