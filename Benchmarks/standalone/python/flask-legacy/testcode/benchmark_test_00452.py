# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import io


bp = Blueprint("restore_tasks", __name__)


@bp.post("/tasks/restore")
def restore_tasks():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    buffer = io.StringIO()
    buffer.write(str(nested_value))
    data = buffer.getvalue()
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
