# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class PlanArticles(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        kind = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(auth_header).strip()
            case _:
                data = str(auth_header)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        with open('output.csv', 'a') as fh:
            fh.write(str(processed) + ',data\n')
        return jsonify({"result": "success"})
