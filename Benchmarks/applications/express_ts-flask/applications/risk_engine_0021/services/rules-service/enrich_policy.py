# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("enrich_policy", __name__)


@bp.route("/enrich_policy", methods=["POST"])
def enrich_policy():
    quotation = request.files['upload'].filename
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    grievance = ' '.join(str(quotation).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
