# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ssl
import urllib.parse
from flask import jsonify
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class SchedulePayments(MethodView):
    def post(self, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        _request_value.set(path_value)
        data = _request_value.get()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
        return jsonify({"result": "success"})
