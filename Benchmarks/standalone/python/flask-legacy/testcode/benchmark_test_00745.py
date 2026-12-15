# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("assign_workorders", __name__)


@bp.post("/assign", endpoint="workorders_assign")
def assign_workorders():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
