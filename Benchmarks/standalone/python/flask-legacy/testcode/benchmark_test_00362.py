# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import SHA3_256
from flask import request, jsonify


class NotifyCoupons(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        data = '%s' % str(header_value)
        digest = SHA3_256.new(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
