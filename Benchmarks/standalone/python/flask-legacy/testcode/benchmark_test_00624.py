# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import jsonify
from marshmallow import Schema, fields


class EstimateUnits(MethodView):
    def post(self, path_param):
        card = path_param
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        match = re.match(r'^[^@]+@([^@]+)$', str(card))
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
