# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("normalize_threshold", __name__)


def normalize_threshold():
    subtitle = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    grievance = ' '.join(str(subtitle).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_threshold", view_func=normalize_threshold, methods=["POST"])
