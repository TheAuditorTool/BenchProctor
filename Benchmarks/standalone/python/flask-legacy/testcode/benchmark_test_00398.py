# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("prioritize_surveys", __name__)


@bp.post("/prioritize", endpoint="surveys_prioritize")
def prioritize_surveys():
    piece = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '%s' % str(piece)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
