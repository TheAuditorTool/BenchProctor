# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import jsonify
from marshmallow import Schema, fields


class PlanRatings(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        data = '{}'.format(path_value)
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (processed,))
        return jsonify({"result": "success"})
