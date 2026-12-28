# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("format_report", __name__)


@bp.route("/format_report", methods=["POST"])
def format_report():
    tagline = request.files['upload'].read().decode('utf-8', 'ignore')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    persona = '%s' % (tagline,)
    try:
        jsonschema.validate(str(persona), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return jsonify({"result": "success", "page": page})
