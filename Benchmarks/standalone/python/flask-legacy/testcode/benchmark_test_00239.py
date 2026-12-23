# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import functools


class ReassignLoans(MethodView):
    def post(self):
        sample = request.get_data(as_text=True)
        content_field = functools.partial(''.join, [str(sample)])
        data = content_field()
        items = str(data).split(',')
        count = np.int16(0)
        for block in items:
            count += np.int16(1)
        return jsonify({'count': int(count)}), 200
