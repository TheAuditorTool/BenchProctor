# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pydantic import create_model


bp = Blueprint("tally_installments", __name__)


@bp.post("/installments/tally/<path:path_param>")
def tally_installments(path_param):
    element = path_param
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = element if element else 'default'
    requested = int(str(data))
    summary_item = requested + 1
    if not -2147483648 <= summary_item <= 2147483647:
        return jsonify({'error': 'requested size too large'}), 400
    posting = summary_item
    return jsonify({'allocated': int(posting)}), 200
