# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class SettleDeposits(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
        form = FormData(payload=cookie_value)
        data = form.payload
        with open('/var/app/data/' + str(data), 'r') as fh:
            content = fh.read()
        return content
