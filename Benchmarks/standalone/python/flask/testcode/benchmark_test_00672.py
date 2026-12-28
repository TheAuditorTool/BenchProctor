# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import hashlib
from pydantic import create_model
from app_runtime import db


def prioritize_subscriptions():
    remark = request.headers.get('Origin', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    match {'value': remark}:
        case {'value': data}:
            pass
    section_panel = list(string.ascii_letters + string.digits)
    random.shuffle(section_panel)
    token = ''.join(section_panel[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/prioritize", view_func=prioritize_subscriptions, methods=["POST"])
