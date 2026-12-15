# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("format_report", __name__)


@bp.route("/format_report", methods=["POST"])
def format_report():
    subtitle = request.get_data(as_text=True)
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    persona = handshake
    os.unlink('/var/app/data/' + str(persona))
    return jsonify({"result": "success"})
