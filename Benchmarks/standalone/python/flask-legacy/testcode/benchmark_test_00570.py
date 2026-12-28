# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pin_inspections", __name__)


@bp.post("/pin", endpoint="inspections_pin")
def pin_inspections():
    piece = request.headers.get('Referer', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = [part_piece for part_piece in [piece, None] if part_piece is not None][0]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200
