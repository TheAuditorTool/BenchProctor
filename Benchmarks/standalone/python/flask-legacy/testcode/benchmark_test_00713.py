# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
import re
from marshmallow import Schema, fields


class LockDrivers(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        data = ','.join(map(str.strip, str(path_value).split(',')))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (processed,))
        return jsonify({"result": "success"})
