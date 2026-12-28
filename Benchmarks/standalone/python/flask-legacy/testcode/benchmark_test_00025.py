# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify


bp = Blueprint("detail_shipments", __name__)


@bp.post("/detail", endpoint="shipments_detail")
def detail_shipments():
    column = request.headers.get('X-Custom-Header', '')
    data = str(column).replace('\x00', '')
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return jsonify({'digest': str(digest)}), 200
