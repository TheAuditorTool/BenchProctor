# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("merge_installments", __name__)


@bp.post("/installments/merge")
def merge_installments():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    def restate_block(cell):
        return cell.strip()
    data = restate_block(nested_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
