# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re


bp = Blueprint("close_prices", __name__)


@bp.post("/prices/close")
def close_prices():
    portion = request.get_data(as_text=True)
    part_piece = str(portion).split(',')
    data = ' '.join(part_piece)
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['order_by'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    eval(str(data))
    return jsonify({"result": "success"})
