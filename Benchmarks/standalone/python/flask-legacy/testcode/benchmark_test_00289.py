# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("schedule_courses", __name__)


@bp.post("/schedule", endpoint="courses_schedule")
def schedule_courses():
    listing = request.get_data(as_text=True)
    data = f'{listing!s}'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(data))
    return jsonify({"result": "success"})
