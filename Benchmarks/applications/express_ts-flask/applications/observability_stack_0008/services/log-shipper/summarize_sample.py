# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("summarize_sample", __name__)


def summarize_sample():
    preface = request.headers.get('X-Custom-Header', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    gauge, _sep, _rest = str(preface).partition('\x00')
    try:
        jsonschema.validate(str(gauge), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(gauge))
    return jsonify({"result": "success", "page": page})


bp.post("/summarize_sample")(summarize_sample)
