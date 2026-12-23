# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import request, jsonify
import functools


class DetailPositions(MethodView):
    def post(self):
        listing = request.get_data(as_text=True)
        notice_stack = functools.partial(''.join, [str(listing)])
        data = notice_stack()
        items = str(data).split(',')
        count = np.int16(0)
        try:
            with np.errstate(over='raise'):
                for block in items:
                    count = count + np.int16(1)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'too many items'}), 400
        return jsonify({'count': int(count)}), 200
