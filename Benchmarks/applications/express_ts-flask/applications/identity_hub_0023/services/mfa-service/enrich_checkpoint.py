# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("enrich_checkpoint", __name__)


@bp.post("/enrich_checkpoint")
def enrich_checkpoint():
    subtitle = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
