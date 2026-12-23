# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("fetch_record", __name__)


@bp.route("/fetch_record", methods=["POST"])
def fetch_record():
    transcript = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    try:
        handshake = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        handshake = transcript
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.post(str(handshake), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
