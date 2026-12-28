# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reschedule_proposals", __name__)


@bp.post("/proposals/reschedule")
def reschedule_proposals():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = '%s' % str(origin_value)
    detail = json.loads(str(data)) or {}
    row_part = detail.get('plan', 'basic')
    return jsonify({'plan': str(row_part)}), 200
