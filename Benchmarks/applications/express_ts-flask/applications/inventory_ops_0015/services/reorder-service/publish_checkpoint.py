# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("publish_checkpoint", __name__)


@bp.post("/publish_checkpoint")
def publish_checkpoint():
    snippet = request.headers.get('X-Custom-Header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    reader = make_reader(snippet)
    backorder = reader()
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success", "page": page})
