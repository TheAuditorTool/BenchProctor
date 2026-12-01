# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("prune_receipt", __name__)


@bp.route("/prune_receipt", methods=["POST"])
def prune_receipt():
    memo = request.cookies.get('session_token', '')
    if memo:
        handshake = memo
    else:
        handshake = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    footnote = handshake
    return render_template_string('<div>{{ value|safe }}</div>', value=str(footnote))
