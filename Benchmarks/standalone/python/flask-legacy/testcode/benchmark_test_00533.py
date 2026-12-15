# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("publish_warranties", __name__)


@bp.post("/warranties/publish")
def publish_warranties():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})
