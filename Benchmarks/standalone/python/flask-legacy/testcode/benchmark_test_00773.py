# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re


bp = Blueprint("reopen_fulfillments", __name__)


@bp.post("/reopen", endpoint="fulfillments_reopen")
def reopen_fulfillments():
    posting = request.get_data(as_text=True)
    memo_part = str(posting).split(',')
    data = ' '.join(memo_part)
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['order_by'] = requested
    eval(str(data))
    return jsonify({"result": "success"})
