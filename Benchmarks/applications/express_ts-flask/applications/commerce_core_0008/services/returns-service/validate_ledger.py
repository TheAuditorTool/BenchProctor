# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_ledger", __name__)


@bp.post("/validate_ledger")
def validate_ledger():
    snippet = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    voucher = ' '.join(str(snippet).split())
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', voucher)
    return jsonify({"result": "success"})
