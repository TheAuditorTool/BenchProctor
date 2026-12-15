# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import re
from flask import request, jsonify
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class UnlockPurchases(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        _request_value.set(field_value)
        data = _request_value.get()
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(processed))
        return jsonify({"result": "success"})
