# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify


bp = Blueprint("cancel_guests", __name__)


@bp.post("/guests/cancel")
def cancel_guests():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    data = ' '.join(str(graphql_var).split())
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200
