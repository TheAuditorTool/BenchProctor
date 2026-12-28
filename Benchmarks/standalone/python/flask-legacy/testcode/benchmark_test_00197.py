# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
from marshmallow import Schema, fields


def rework_strip(row):
    def combine_block():
        return row.strip()
    return combine_block

class SettleContracts(MethodView):
    def post(self):
        section_extent = request.args.get('id', '')
        section_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section_extent})['value']
        content = rework_strip(section_extent)
        data = content()
        title = yaml.safe_load(data)
        return jsonify({'parsed': str(title)}), 200
