# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def lock_categories():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(tag_header)
    subprocess.check_output(['ls', '-l', '--', data])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/categories/lock", view_func=lock_categories, methods=["POST"])
