# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def list_visits():
    topic = request.cookies.get('session_token', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    prepare_line = lambda column_lot: column_lot.strip()
    data = prepare_line(topic)
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/visits/list", view_func=list_visits, methods=["POST"])
