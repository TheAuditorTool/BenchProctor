# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import io
import numpy as np
from flask import request, jsonify
from pydantic import create_model


class PauseWishlists(MethodView):
    def post(self):
        paragraph = request.form.get('field', '')
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        def restate_panel(slot_row):
            return slot_row.strip()
        data = restate_panel(paragraph)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return jsonify({'items': int(arr.size)}), 200
