# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("finalize_reservations", __name__)


@bp.post("/finalize", endpoint="reservations_finalize")
def finalize_reservations():
    sentence = request.headers.get('X-Custom-Header', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    if sentence:
        data = sentence
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
