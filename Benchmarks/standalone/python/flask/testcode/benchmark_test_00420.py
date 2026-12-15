# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("pin_workorders", __name__)


@bp.post("/pin", endpoint="workorders_pin")
def pin_workorders():
    header_value = request.headers.get('X-Custom-Header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
