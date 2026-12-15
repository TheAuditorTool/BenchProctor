# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("submit_reservations", __name__)


@bp.post("/reservations/submit")
def submit_reservations():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = ' '.join(str(header_value).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return send_file('/var/app/data/' + str(processed))
