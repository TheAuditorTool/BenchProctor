# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify


bp = Blueprint("pause_workorders", __name__)


@bp.post("/pause", endpoint="workorders_pause")
def pause_workorders():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    data = str(graphql_var)[:1048576]
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    flash(str(processed), 'notice')
    return jsonify({'queued': True}), 200
