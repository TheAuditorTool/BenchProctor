# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def reopen_trips():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    parts = str(forwarded_host).split(',')
    data = ' '.join(parts)
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/trips/reopen", view_func=reopen_trips, methods=["POST"])
