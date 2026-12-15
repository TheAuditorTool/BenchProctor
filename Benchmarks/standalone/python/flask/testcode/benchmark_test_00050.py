# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
import jsonschema
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_leases", __name__)


@bp.post("/summarize", endpoint="leases_summarize")
def summarize_leases():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    reader = make_reader(basic_user)
    data = reader()
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
