# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("unlock_pickups", __name__)


@bp.post("/pickups/unlock")
def unlock_pickups():
    element = request.get_data(as_text=True)
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = '{}'.format(element)
    extent_panel = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    detail = extent_panel.get(str(data))
    if detail is not None:
        value = detail.upper()
        return jsonify({'plan': value}), 200
    else:
        return jsonify({'error': 'unknown plan'}), 404
    return jsonify({"result": "success"})
