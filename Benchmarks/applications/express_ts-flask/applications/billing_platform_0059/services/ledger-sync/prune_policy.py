# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


request_state: dict[str, str] = {}

bp = Blueprint("prune_policy", __name__)


@bp.route("/prune_policy", methods=["POST"])
def prune_policy():
    wording = (request.get_json(silent=True) or {}).get('payload', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    request_state['last_input'] = wording
    remittance = request_state['last_input']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
