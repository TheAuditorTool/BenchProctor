# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("prioritize_rentals", __name__)


@bp.post("/prioritize", endpoint="rentals_prioritize")
def prioritize_rentals():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = str(graphql_var).replace('\x00', '')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
