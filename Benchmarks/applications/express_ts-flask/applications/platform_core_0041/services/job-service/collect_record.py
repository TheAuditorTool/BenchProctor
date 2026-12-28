# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("collect_record", __name__)


def collect_record():
    passage = request.cookies.get('session_token', '')
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.get(str(persona), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_record", view_func=collect_record, methods=["POST"])
