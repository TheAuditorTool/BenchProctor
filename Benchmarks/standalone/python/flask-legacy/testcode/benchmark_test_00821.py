# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


class SuspendAgreements(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        parts = []
        for token in str(nested_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
