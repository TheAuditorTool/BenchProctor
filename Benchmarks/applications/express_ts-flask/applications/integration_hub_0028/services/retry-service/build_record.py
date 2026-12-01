# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("build_record", __name__)


@bp.route("/build_record", methods=["POST"])
def build_record():
    memo = request.get_data(as_text=True)
    handshake = '%s' % (memo,)
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    footnote = handshake
    subprocess.run('echo ' + str(footnote), shell=True)
    return jsonify({"result": "success"})
