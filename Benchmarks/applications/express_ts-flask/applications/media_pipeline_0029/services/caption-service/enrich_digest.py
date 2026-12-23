# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from pydantic import create_model


bp = Blueprint("enrich_digest", __name__)


def enrich_digest():
    phrase = request.headers.get('X-Custom-Header', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def normalize(value):
        return value.strip()
    montage = normalize(phrase)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    montage = destinations.get(str(montage), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(montage)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/enrich_digest")(enrich_digest)
