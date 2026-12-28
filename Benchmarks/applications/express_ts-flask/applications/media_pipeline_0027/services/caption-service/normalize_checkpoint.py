# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_checkpoint", __name__)


def normalize_checkpoint():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    reader = make_reader(subject)
    montage = reader()
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(montage))
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/normalize_checkpoint", view_func=normalize_checkpoint, methods=["POST"])
