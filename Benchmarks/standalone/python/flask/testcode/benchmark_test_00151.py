# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("assign_milestones", __name__)


@bp.post("/milestones/assign")
def assign_milestones():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    fields = {'value': nested_value}
    data = fields.get('value', '')
    exec(str(data))
    return jsonify({"result": "success"})
