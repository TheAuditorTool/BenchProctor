# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import jsonschema
from flask import request, jsonify
import contextvars


pattern_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class DetailDeposits(MethodView):
    def post(self):
        caption = request.headers.get('Referer', '')
        pattern_batch.set(caption)
        data = pattern_batch.get()
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return jsonify({'found': bool(matches)}), 200
