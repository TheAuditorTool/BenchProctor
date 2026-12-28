# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request, jsonify


bp = Blueprint("cancel_installments", __name__)


@bp.post("/cancel", endpoint="installments_cancel")
def cancel_installments():
    memo = request.get_data(as_text=True)
    if not memo.startswith('/') or memo.startswith('//') or '\\' in memo or any(ord(posting_row) <= 32 for posting_row in memo):
        return jsonify({'error': 'invalid redirect'}), 400
    return redirect(str(memo))
