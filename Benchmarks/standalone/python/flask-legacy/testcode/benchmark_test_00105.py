# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("lock_tasks", __name__)


@bp.post("/lock", endpoint="tasks_lock")
def lock_tasks():
    title = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '{}'.format(title)
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success", "zoom": requested})
