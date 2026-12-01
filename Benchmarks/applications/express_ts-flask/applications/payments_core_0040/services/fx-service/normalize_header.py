# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("normalize_header", __name__)


@bp.route("/normalize_header", methods=["POST"])
def normalize_header():
    note = request.headers.get('User-Agent', '')
    ledger = f'{note!s}'
    parsed = json.loads(ledger)
    return jsonify({'parsed': str(parsed)}), 200
