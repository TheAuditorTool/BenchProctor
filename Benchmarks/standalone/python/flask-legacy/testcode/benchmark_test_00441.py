# SPDX-License-Identifier: Apache-2.0
import random
import string
from flask import request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


def lock_leads():
    passage = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    try:
        data = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        data = passage
    chars = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/leads/lock", view_func=lock_leads, methods=["POST"])
