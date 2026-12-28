# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def summarize_memberships():
    extent = request.headers.get('X-Custom-Header', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    reader = make_reader(extent)
    data = reader()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/memberships/summarize", view_func=summarize_memberships, methods=["POST"])
