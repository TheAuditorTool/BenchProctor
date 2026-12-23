# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("load_record", __name__)


def load_record():
    caption = request.headers.get('X-Forwarded-Host', '')
    form = FormData(payload=caption)
    synopsis = form.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    synopsis = destinations.get(str(synopsis), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(synopsis)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.add_url_rule("/load_record", view_func=load_record, methods=["POST"])
