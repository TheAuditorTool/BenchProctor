# SPDX-License-Identifier: Apache-2.0
import sys
from flask import jsonify
from marshmallow import Schema, fields


def create_orders(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
