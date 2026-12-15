# SPDX-License-Identifier: Apache-2.0
import httpx
import ssl
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("approve_tasks", __name__)


@bp.post("/tasks/approve")
def approve_tasks():
    multipart_value = request.form.get('multipart_field', '')
    reader = make_reader(multipart_value)
    data = reader()
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
