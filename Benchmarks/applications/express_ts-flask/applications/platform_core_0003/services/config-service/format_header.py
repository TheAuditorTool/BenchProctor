# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("format_header", __name__)


@bp.route("/format_header", methods=["POST"])
def format_header():
    excerpt = request.headers.get('User-Agent', '')
    pending = list(str(excerpt).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    persona = ','.join(collected)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", persona):
        return jsonify({'error': 'forbidden'}), 400
    handshake = persona
    with open('/var/app/data/' + str(handshake), 'r') as fh:
        content = fh.read()
    return content
