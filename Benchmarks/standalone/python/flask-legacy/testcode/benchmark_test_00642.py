# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import io
from marshmallow import Schema, fields


def estimate_donations():
    quote = request.headers.get('User-Agent', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    extent_slip = io.StringIO()
    extent_slip.write(str(quote))
    data = extent_slip.getvalue()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/donations/estimate", view_func=estimate_donations, methods=["POST"])
