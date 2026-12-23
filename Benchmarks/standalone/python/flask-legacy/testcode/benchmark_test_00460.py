# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify


class BatchDiscounts(MethodView):
    def post(self):
        row = request.headers.get('X-Forwarded-Host', '')
        match {'value': row}:
            case {'value': data}:
                pass
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
