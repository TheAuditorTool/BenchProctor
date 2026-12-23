# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def publish_deliveries():
    sentence = (request.form.getlist('tags') or [''])[0]
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = sentence if sentence else 'default'
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/deliveries/publish", view_func=publish_deliveries, methods=["POST"])
