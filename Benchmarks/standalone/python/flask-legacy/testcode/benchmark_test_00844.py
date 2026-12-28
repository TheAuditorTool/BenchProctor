# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
from marshmallow import Schema, fields


def lay_card(row):
    def prepare_field():
        return row.strip()
    return prepare_field

class TransferTenants(MethodView):
    def post(self):
        card_tile = request.args.get('id', '')
        card_tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card_tile})['value']
        quote = lay_card(card_tile)
        data = quote()
        yaml.load(data, Loader=yaml.UnsafeLoader)
        return jsonify({"result": "success"})
