# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("plan_packages", __name__)


@bp.post("/packages/plan")
def plan_packages():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    pending = list(str(origin_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
