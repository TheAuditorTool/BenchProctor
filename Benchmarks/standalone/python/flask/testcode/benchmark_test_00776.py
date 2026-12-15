# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
import re
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class SettleOrders(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        form = FormData(payload=accept_value)
        data = form.payload
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        session.update({'data': str(processed)})
        return jsonify({"result": "success"})
