# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class EstimateSeasons(MethodView):
    def post(self):
        tile = request.form.get('field', '')
        tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
        data = ','.join(map(str.strip, str(tile).split(',')))
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return jsonify({'digest': str(digest)}), 200
