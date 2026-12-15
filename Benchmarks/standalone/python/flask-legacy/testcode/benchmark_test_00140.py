# SPDX-License-Identifier: Apache-2.0
import os
import base64
from flask import request, jsonify
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def lock_suppliers():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    try:
        data = json.loads(tag_header).get('value', tag_header)
    except (json.JSONDecodeError, AttributeError):
        data = tag_header
    token = base64.urlsafe_b64encode(os.urandom(24)).decode()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
