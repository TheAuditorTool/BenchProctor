# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ArchiveReceipts(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
        _request_value.set(cookie_value)
        data = _request_value.get()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        with open('/var/app/data/' + str(processed), 'r') as fh:
            content = fh.read()
        return content
