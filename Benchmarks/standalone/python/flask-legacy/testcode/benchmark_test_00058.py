# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("unlock_partners", __name__)


@bp.post("/partners/unlock")
def unlock_partners():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '%s' % str(remark)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
