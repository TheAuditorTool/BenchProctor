# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


class RescheduleClinics(MethodView):
    def post(self):
        paragraph = request.headers.get('Authorization', '')
        paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
        section_strip = {'value': '', 'mode': 'plain'} | {'value': paragraph}
        data = section_strip['value']
        element = shutil.which(str(data))
        if element is None:
            return jsonify({'error': 'tool not installed'}), 404
        name = element.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
