# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_packages", __name__)


@bp.post("/packages/reconcile")
def reconcile_packages():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '%s' % str(nested_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
