# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("resume_lessons", __name__)


@bp.post("/lessons/resume")
def resume_lessons():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = '{}'.format(nested_value)
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200
