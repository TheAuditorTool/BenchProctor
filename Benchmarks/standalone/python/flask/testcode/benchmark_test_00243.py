# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_agreements():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(tag_header)
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/agreements/lock", view_func=lock_agreements, methods=["POST"])
