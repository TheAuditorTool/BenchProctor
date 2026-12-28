# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify


class DuplicateAssets(MethodView):
    def post(self):
        portion = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        data = f'{portion!s}'
        items = str(data).split(',')
        count = np.int16(0)
        for remark_page in items:
            count += np.int16(1)
        return jsonify({'count': int(count)}), 200
