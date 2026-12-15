# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import jsonify
from pydantic import create_model


class ConfirmTransfers(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        data = str(path_value).replace('\x00', '')
        count = int(str(data))
        buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return jsonify({'allocated': int(buffer.size)}), 200
