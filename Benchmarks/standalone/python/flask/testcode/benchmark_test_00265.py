# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import Blueprint, request, jsonify
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("summarize_installments", __name__)


@bp.post("/summarize", endpoint="installments_summarize")
def summarize_installments():
    row = (request.form.getlist('tags') or [''])[0]
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    row_item = io.StringIO()
    row_item.write(str(row))
    data = row_item.getvalue()
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
