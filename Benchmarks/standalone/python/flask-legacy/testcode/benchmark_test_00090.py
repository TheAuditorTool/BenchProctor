# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("review_vouchers", __name__)


@bp.post("/review", endpoint="vouchers_review")
def review_vouchers():
    sentence = request.get_data(as_text=True)
    data = f'{sentence!s}'
    eval(str(data))
    return jsonify({"result": "success"})
