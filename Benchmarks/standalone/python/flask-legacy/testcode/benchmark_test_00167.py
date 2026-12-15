# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class ReviewProducts(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        data, _sep, _rest = str(referer_value).partition('\x00')
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
