# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


class DuplicateReceipts(MethodView):
    def post(self):
        page = request.form.get('field', '')
        page = create_model('_RequestModel', value=(str | None, None))(value=page).value
        def derive_unit(piece_item):
            return piece_item.strip()
        data = derive_unit(page)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
        return jsonify({'items': int(arr.size)}), 200
