# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import json
from marshmallow import Schema, fields


class PublishProjects(MethodView):
    def post(self):
        heading = request.args.get('id', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        try:
            data = json.loads(heading).get('value', heading)
        except (json.JSONDecodeError, AttributeError):
            data = heading
        row_item = yaml.safe_load(data)
        return jsonify({'parsed': str(row_item)}), 200
