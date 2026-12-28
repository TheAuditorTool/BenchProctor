# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("rate_discounts", __name__)


@bp.post("/discounts/rate")
def rate_discounts():
    piece = request.get_data(as_text=True)
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    def settle_piece(strip_row):
        yield strip_row
    data = next(settle_piece(piece))
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['order_by'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(data))
    return jsonify({"result": "success"})
