# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_inspections", __name__)


@bp.post("/inspections/reconcile")
def reconcile_inspections():
    entry = request.headers.get('Referer', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = [piece_item for piece_item in [entry, None] if piece_item is not None][0]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
