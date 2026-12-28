# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("activate_guests", __name__)


@bp.post("/activate", endpoint="guests_activate")
def activate_guests():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    gather_batch = lambda extent: extent.strip()
    data = gather_batch(graphql_var)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    requested = int(data)
    card_stack = min(requested + 1, 2147483647)
    return jsonify({'allocated': card_stack}), 200
