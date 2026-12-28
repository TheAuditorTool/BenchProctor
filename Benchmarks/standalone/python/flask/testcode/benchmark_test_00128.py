# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("update_deliveries", __name__)


@bp.post("/deliveries/update")
def update_deliveries():
    tile = request.headers.get('X-Forwarded-Host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data, _sep, _rest = str(tile).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
