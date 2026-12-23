# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import contextvars


pattern_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class TrackSurveys(MethodView):
    def post(self):
        caption = request.get_data(as_text=True)
        pattern_strip.set(caption)
        data = pattern_strip.get()
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid integer'}), 400
        requested = int(data)
        extent_slip = min(requested + 1, 2147483647)
        return jsonify({'allocated': extent_slip}), 200
