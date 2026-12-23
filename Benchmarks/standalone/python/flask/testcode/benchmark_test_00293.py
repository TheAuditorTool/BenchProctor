# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import re
from flask import request, jsonify


bp = Blueprint("estimate_warranties", __name__)


@bp.post("/estimate", endpoint="warranties_estimate")
def estimate_warranties():
    text = request.get_data(as_text=True)
    element_part = {'value': '', 'mode': 'plain'} | {'value': text}
    data = element_part['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
