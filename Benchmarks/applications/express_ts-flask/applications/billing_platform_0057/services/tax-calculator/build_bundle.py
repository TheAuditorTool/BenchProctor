# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from pydantic import create_model


bp = Blueprint("build_bundle", __name__)


def build_bundle():
    caption = request.files['upload'].read().decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(dunning)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.add_url_rule("/build_bundle", view_func=build_bundle, methods=["POST"])
