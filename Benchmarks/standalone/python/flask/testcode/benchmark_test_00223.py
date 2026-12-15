# SPDX-License-Identifier: Apache-2.0
import os
import base64
from urllib.parse import unquote
from flask import request, jsonify
import hashlib
from app_runtime import db


def restore_itineraries():
    user_id = request.args.get('id', '')
    data = unquote(user_id)
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/itineraries/restore", view_func=restore_itineraries, methods=["POST"])
