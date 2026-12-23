# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("rotate_schedule", __name__)


def rotate_schedule():
    citation = request.headers.get('Referer', '')
    parts = str(citation).split(',')
    rendition = ' '.join(parts)
    try:
        jsonschema.validate(str(rendition), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return jsonify({"result": "success", "page": page})


bp.add_url_rule("/rotate_schedule", view_func=rotate_schedule, methods=["POST"])
