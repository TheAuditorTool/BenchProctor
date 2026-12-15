# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("reconcile_seasons", __name__)


@bp.post("/reconcile", endpoint="seasons_reconcile")
def reconcile_seasons():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(accept_value),))
    return jsonify({'record': dict(record) if record else None}), 200
