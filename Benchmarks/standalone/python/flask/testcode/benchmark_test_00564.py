# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("reserve_carriers", __name__)


@bp.post("/reserve", endpoint="carriers_reserve")
def reserve_carriers():
    sample = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    if sample:
        data = sample
    else:
        data = ''
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return jsonify({'name': str(value)}), 200
