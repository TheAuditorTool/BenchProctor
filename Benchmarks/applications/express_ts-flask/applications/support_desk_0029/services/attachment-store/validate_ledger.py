# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


bp = Blueprint("validate_ledger", __name__)


@bp.route("/validate_ledger", methods=["POST"])
def validate_ledger():
    transcript = request.cookies.get('session_token', '')
    inquiry = f'{transcript!s}'
    s = socket.create_connection((urllib.parse.urlparse(str(inquiry)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
