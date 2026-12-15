# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import json
import numpy as np
from flask import request, jsonify


class ReserveAppointments(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        try:
            data = json.loads(upload_name).get('value', upload_name)
        except (json.JSONDecodeError, AttributeError):
            data = upload_name
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
