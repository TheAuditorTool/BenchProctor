# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import request, jsonify


bp = Blueprint("price_claims", __name__)


@bp.post("/price", endpoint="claims_price")
def price_claims():
    accept_value = request.headers.get('Accept', '')
    data = '{}'.format(accept_value)
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
