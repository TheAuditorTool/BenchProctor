# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("validate_threshold", __name__)


@bp.post("/validate_threshold")
def validate_threshold():
    transcript = (request.get_json(silent=True) or {}).get('payload', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    fields = {'value': transcript}
    parcel = fields.get('value', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
