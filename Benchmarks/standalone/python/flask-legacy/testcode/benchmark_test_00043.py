# SPDX-License-Identifier: Apache-2.0
import random
from flask import request, jsonify
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def create_vehicles():
    chunk = request.files['upload'].filename
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    match {'value': chunk}:
        case {'value': data}:
            pass
    token = random.SystemRandom().randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/vehicles/create", view_func=create_vehicles, methods=["POST"])
