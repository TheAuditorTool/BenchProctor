# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("summarize_config", __name__)


def summarize_config():
    paragraph = request.files['upload'].read().decode('utf-8', 'ignore')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    tagline = f'{paragraph!s}'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    tagline = destinations.get(str(tagline), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(tagline)).hostname, 80))
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_config", view_func=summarize_config, methods=["POST"])
