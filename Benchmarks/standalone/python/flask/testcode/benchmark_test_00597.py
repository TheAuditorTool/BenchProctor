# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class FinalizePrices(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
        _request_value.set(forwarded_ip)
        data = _request_value.get()
        settings = json.loads(str(data))
        if settings is None:
            return jsonify({'error': 'no settings'}), 400
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
