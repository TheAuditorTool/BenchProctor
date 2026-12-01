# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("load_schedule", __name__)


@bp.route("/load_schedule", methods=["POST"])
def load_schedule():
    subtitle = request.cookies.get('session_token', '')
    handshake = unquote(subtitle)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    memo = handshake
    os.system('echo ' + str(memo))
    return jsonify({"result": "success"})
