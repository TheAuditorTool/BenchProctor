# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("price_facilities", __name__)


@bp.post("/facilities/price")
def price_facilities():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    fields = {'value': host_value}
    data = fields.get('value', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
