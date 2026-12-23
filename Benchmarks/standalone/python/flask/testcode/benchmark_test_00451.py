# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import functools
from pydantic import create_model


class SummarizeSurveys(MethodView):
    def post(self):
        panel = request.get_data(as_text=True)
        panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
        extent_row = functools.partial(''.join, [str(panel)])
        data = extent_row()
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
