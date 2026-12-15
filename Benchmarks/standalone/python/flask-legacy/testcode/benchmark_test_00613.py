# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify


bp = Blueprint("cancel_itineraries", __name__)


@bp.post("/cancel", endpoint="itineraries_cancel")
def cancel_itineraries():
    header_value = request.headers.get('X-Custom-Header', '')
    data, _sep, _rest = str(header_value).partition('\x00')
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
