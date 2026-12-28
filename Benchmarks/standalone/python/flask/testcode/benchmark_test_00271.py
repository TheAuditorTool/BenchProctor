# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("estimate_channels", __name__)


@bp.post("/channels/estimate")
def estimate_channels():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    token = '%032x' % random.SystemRandom().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
