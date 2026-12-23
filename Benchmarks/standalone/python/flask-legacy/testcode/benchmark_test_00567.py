# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


def suspend_prescriptions():
    content = request.form.get('field', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    segment_panel = {'value': '', 'mode': 'plain'} | {'value': content}
    data = segment_panel['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/prescriptions/suspend", view_func=suspend_prescriptions, methods=["POST"])
