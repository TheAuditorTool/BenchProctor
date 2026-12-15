# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class DetailTrainings(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data = ' '.join(str(tag_value).split())
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
