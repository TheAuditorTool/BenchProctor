# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("plan_milestones", __name__)


@bp.post("/plan", endpoint="milestones_plan")
def plan_milestones():
    page = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    if page:
        data = page
    else:
        data = ''
    requested = int(str(data))
    column_lot = requested + 1
    if not -2147483648 <= column_lot <= 2147483647:
        return jsonify({'error': 'requested size too large'}), 400
    detail = column_lot
    return jsonify({'allocated': int(detail)}), 200
