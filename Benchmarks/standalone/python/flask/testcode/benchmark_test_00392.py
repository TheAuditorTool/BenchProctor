# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class NotifyInspections(MethodView):
    def post(self):
        column = (request.headers.getlist('X-Tag') or [''])[0]
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        data = ' '.join(str(column).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        os.system('echo ' + str(data))
        return jsonify({"result": "success"})
