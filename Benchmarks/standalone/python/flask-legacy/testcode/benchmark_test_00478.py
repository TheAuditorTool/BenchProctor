# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model


class PinShifts(MethodView):
    def post(self):
        quote = (request.form.getlist('tags') or [''])[0]
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        try:
            data = json.loads(quote).get('value', quote)
        except (json.JSONDecodeError, AttributeError):
            data = quote
        passage_group = json.JSONDecoder().decode(str(data))
        return jsonify({'parsed': str(passage_group)}), 200
