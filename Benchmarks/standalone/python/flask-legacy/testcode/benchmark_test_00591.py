# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from dataclasses import dataclass
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("finalize_rosters", __name__)


@bp.post("/finalize", endpoint="rosters_finalize")
def finalize_rosters():
    header_value = request.headers.get('X-Custom-Header', '')
    form = FormData(payload=header_value)
    data = form.payload
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
