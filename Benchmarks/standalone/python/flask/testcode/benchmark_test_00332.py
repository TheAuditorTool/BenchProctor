# SPDX-License-Identifier: Apache-2.0
import secrets
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def confirm_guests():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    def normalize(value):
        return value.strip()
    data = normalize(forwarded_host)
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/guests/confirm", view_func=confirm_guests, methods=["POST"])
