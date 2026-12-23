# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class AssignMilestones(MethodView):
    def post(self):
        element = request.headers.get('X-Custom-Header', '')
        element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
        extent_tile = 'json' if str(element).lstrip().startswith('{') else 'text'
        match extent_tile:
            case 'json':
                data = str(element).strip()
            case _:
                data = str(element)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return jsonify({"result": "success"})
