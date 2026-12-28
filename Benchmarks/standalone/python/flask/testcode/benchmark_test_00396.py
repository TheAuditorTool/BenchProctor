# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify


class ReserveDeliveries(MethodView):
    def post(self):
        tile = request.headers.get('Accept', '')
        data = '%s' % str(tile)
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
