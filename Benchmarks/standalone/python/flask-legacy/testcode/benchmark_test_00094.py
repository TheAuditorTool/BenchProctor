# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("assign_loans", __name__)


@bp.post("/assign", endpoint="loans_assign")
def assign_loans():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    parsed = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(parsed)}), 200
