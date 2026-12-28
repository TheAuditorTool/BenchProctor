# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignInstallments(MethodView):
    def post(self):
        heading = request.headers.get('X-Forwarded-For', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        recast_batch = lambda row_item: row_item.strip()
        data = recast_batch(heading)
        sheet_slip = json.JSONDecoder().decode(str(data))
        return jsonify({'parsed': str(sheet_slip)}), 200
