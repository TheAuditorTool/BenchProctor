# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("duplicate_balances", __name__)


@bp.post("/balances/duplicate")
def duplicate_balances():
    tile = request.args.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    element_piece = list(str(tile).split(','))
    panel = []
    while element_piece:
        panel.append(element_piece.pop(0).strip())
    data = ','.join(panel)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return jsonify({'digest': str(digest)}), 200
