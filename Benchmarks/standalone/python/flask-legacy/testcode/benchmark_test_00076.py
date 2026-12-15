# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


def approve_plans():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
