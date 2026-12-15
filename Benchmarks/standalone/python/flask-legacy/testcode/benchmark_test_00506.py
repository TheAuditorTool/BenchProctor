# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def rate_prices():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(ua_value))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/prices/rate", view_func=rate_prices, methods=["POST"])
