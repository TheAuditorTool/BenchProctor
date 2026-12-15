# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("validate_header", __name__)


@bp.route("/validate_header", methods=["POST"])
def validate_header():
    notice = request.headers.get('X-Custom-Header', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    reader = make_reader(notice)
    gauge = reader()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(cohort)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
