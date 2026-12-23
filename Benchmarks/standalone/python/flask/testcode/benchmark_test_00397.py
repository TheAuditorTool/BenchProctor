# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("plan_deliveries", __name__)


@bp.post("/deliveries/plan")
def plan_deliveries():
    note = request.headers.get('Authorization', '')
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(note).strip()
        case _:
            data = str(note)
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return jsonify({"result": "success"})
