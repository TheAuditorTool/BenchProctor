# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from flask import request, jsonify


class CreateReviews(MethodView):
    def post(self):
        graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        data = '%s' % (graphql_var,)
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
        return jsonify({'digest': str(digest)}), 200
