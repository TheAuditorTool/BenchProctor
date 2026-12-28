# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


def notify_trips():
    portion = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    if portion:
        data = portion
    else:
        data = ''
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/trips/notify", view_func=notify_trips, methods=["POST"])
