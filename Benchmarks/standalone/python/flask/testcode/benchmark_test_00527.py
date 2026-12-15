# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("cancel_accounts", __name__)


@bp.post("/accounts/cancel")
def cancel_accounts():
    cookie_value = request.cookies.get('session_token', '')
    data = ' '.join(str(cookie_value).split())
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
