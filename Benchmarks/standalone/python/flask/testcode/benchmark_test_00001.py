# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("transfer_reservations", __name__)


@bp.post("/reservations/transfer")
def transfer_reservations():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def resolve_block(phrase):
        return phrase.strip()
    data = resolve_block(raw_body)
    strip_card = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(strip_card)}), 200
