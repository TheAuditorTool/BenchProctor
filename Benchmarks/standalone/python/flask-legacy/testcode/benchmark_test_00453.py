# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import socket
import urllib.parse
from pydantic import create_model


def plan_payments():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = '%s' % str(upload_name)
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/payments/plan", view_func=plan_payments, methods=["POST"])
