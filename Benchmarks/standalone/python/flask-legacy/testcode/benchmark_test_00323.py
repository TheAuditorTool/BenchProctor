# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import jsonify
from marshmallow import Schema, fields


class ConfirmMemberships(MethodView):
    def post(self, path_param):
        title = path_param
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        match = re.match(r'^[^@]+@([^@]+)$', str(title))
        if match is not None:
            domain = match.group(1)
            return jsonify({'domain': domain}), 200
        else:
            return jsonify({'error': 'not an email address'}), 400
        return jsonify({"result": "success"})
