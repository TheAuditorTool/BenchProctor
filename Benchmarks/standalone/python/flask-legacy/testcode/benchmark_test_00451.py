# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def pause_leases():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(tag_header), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/leases/pause", view_func=pause_leases, methods=["POST"])
