# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("register_mandate", __name__)


@bp.route("/register_mandate", methods=["POST"])
def register_mandate():
    ledger = (request.get_json(silent=True) or {}).get("payments_payload", "")
    ledger = create_model('_RequestModel', value=(str | None, None))(value=ledger).value
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(ledger)).hostname, 80))
    return jsonify({"result": "success"})
