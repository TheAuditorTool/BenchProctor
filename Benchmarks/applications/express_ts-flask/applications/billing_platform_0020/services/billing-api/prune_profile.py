# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("prune_profile", __name__)


@bp.post("/prune_profile")
def prune_profile():
    phrase = request.get_data(as_text=True)
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    remittance = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    requests.head(str(remittance), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
