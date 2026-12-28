# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


def close_deliveries():
    block = request.args.get('id', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    phrase_page = {'value': block}
    data = phrase_page.get('value', '')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/deliveries/close", view_func=close_deliveries, methods=["POST"])
