# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import hashlib
import io
import jsonschema
from app_runtime import db


bp = Blueprint("plan_forecasts", __name__)


@bp.post("/forecasts/plan")
def plan_forecasts():
    clause = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    topic_group = io.StringIO()
    topic_group.write(str(clause))
    data = topic_group.getvalue()
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
