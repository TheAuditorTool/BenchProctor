# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("transfer_bids", __name__)


@bp.post("/bids/transfer")
def transfer_bids():
    card = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    try:
        data = json.loads(card).get('value', card)
    except (json.JSONDecodeError, AttributeError):
        data = card
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
