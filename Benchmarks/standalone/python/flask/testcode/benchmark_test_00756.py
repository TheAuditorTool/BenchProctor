# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from pydantic import create_model


bp = Blueprint("review_guests", __name__)


@bp.post("/review", endpoint="guests_review")
def review_guests():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value)[:1048576]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(processed)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
