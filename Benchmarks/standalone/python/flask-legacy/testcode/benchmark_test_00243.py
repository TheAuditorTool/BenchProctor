# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("review_carriers", __name__)


@bp.post("/carriers/review")
def review_carriers():
    card = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data = str(card)[:1048576]
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
