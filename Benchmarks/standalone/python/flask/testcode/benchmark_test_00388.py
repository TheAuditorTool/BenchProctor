# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify


class ListTeams(MethodView):
    def post(self):
        quote = request.headers.get('X-Forwarded-Host', '')
        def rework_batch(field_record):
            return field_record.strip()
        data = rework_batch(quote)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
