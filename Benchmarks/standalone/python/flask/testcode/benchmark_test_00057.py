# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


def archive_plans():
    sheet = request.headers.get('X-Custom-Header', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = bytes.fromhex(sheet).decode('utf-8', 'ignore')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/plans/archive", view_func=archive_plans, methods=["POST"])
