# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("assign_timesheets", __name__)


@bp.post("/timesheets/assign")
def assign_timesheets():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = f'{origin_value!s}'
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
