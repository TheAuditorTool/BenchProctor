# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import jsonschema
from flask import request, jsonify


class ApproveListings(MethodView):
    def post(self):
        section = request.form.get('multipart_field', '')
        match {'value': section}:
            case {'value': data}:
                pass
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
