# SPDX-License-Identifier: Apache-2.0
import random
from flask import Blueprint, request, jsonify
import json
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("archive_loans", __name__)


@bp.post("/archive", endpoint="loans_archive")
def archive_loans():
    chunk = request.form.get('field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    try:
        data = json.loads(chunk).get('value', chunk)
    except (json.JSONDecodeError, AttributeError):
        data = chunk
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
