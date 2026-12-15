# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("track_payouts", __name__)


@bp.post("/payouts/track")
def track_payouts():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body)[:1048576]
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
