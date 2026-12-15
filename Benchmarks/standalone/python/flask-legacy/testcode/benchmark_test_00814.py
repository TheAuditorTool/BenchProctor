# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import io


bp = Blueprint("pin_units", __name__)


@bp.post("/pin", endpoint="units_pin")
def pin_units():
    accept_value = request.headers.get('Accept', '')
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
