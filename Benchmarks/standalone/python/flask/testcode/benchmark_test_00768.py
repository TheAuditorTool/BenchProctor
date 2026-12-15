# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_ratings", __name__)


@bp.post("/ratings/list")
def list_ratings():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    fields = {'value': graphql_var}
    data = fields.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
