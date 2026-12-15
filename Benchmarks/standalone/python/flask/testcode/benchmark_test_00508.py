# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from dataclasses import dataclass
from flask import request, jsonify
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class UpdateExpenses(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        form = FormData(payload=tag_value)
        data = form.payload
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
