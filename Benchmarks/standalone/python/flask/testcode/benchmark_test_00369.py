# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
from flask import request, jsonify
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def tally_appointments():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    parts = []
    for token in str(raw_body).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return jsonify({'username': username}), 201


def init_app(app):
    app.add_url_rule("/appointments/tally", view_func=tally_appointments, methods=["POST"])
