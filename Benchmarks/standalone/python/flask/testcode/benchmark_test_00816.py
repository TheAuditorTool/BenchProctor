# SPDX-License-Identifier: Apache-2.0
import uuid
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def summarize_carriers():
    detail = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    data, item_group, item = str(detail).partition('\x00')
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200


def init_app(app):
    app.add_url_rule("/carriers/summarize", view_func=summarize_carriers, methods=["POST"])
