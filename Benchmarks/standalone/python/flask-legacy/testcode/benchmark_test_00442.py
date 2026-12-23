# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA3_256
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rate_payouts", __name__)


@bp.post("/rate", endpoint="payouts_rate")
def rate_payouts():
    outline = request.form.get('field', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = ','.join(map(str.strip, str(outline).split(',')))
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
