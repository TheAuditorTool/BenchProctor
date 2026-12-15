# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignPatients(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        def values(item):
            yield item
        data = next(values(accept_value))
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
