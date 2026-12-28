# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import jsonify


class PublishItineraries(MethodView):
    def post(self, path_param):
        tile = path_param
        if tile:
            data = tile
        else:
            data = ''
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
