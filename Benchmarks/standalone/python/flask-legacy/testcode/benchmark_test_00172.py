# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import contextvars


itinerary_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("schedule_leases", __name__)


@bp.post("/schedule", endpoint="leases_schedule")
def schedule_leases():
    section = request.get_data(as_text=True)
    itinerary_line.set(section)
    data = itinerary_line.get()
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
    else:
        return jsonify({'error': 'tool not installed'}), 404
    return jsonify({"result": "success"})
