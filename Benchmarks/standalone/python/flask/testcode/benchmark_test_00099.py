# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def reconcile_shipments():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    parts = str(basic_user).split(',')
    data = ' '.join(parts)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/shipments/reconcile", view_func=reconcile_shipments, methods=["POST"])
