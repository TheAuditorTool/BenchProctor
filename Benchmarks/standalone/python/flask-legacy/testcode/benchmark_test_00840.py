# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
import re
from flask import request, jsonify
import io


bp = Blueprint("transfer_agreements", __name__)


@bp.post("/agreements/transfer")
def transfer_agreements():
    element = request.headers.get('X-Forwarded-Host', '')
    block_piece = io.StringIO()
    block_piece.write(str(element))
    data = block_piece.getvalue()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
