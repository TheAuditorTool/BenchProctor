# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class ExtendLeases(MethodView):
    def post(self):
        paragraph = (request.form.getlist('tags') or [''])[0]
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        data = '%s' % str(paragraph)
        item_line = json.JSONDecoder().decode(str(data))
        return jsonify({'parsed': str(item_line)}), 200
