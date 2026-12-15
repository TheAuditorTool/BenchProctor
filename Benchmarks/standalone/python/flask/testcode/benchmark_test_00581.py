# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


def schedule_trips():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = str(user_id)[:1048576]
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
