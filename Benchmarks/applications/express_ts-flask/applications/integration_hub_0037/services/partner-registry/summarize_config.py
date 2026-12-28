# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_config", __name__)


def summarize_config():
    heading = request.cookies.get('session_token', '')
    def normalize(value):
        return value.strip()
    handshake = normalize(heading)
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_config", view_func=summarize_config, methods=["POST"])
