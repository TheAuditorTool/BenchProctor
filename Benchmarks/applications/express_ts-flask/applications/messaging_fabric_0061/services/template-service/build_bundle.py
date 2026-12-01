# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("build_bundle", __name__)


@bp.route("/build_bundle", methods=["POST"])
def build_bundle():
    footnote = request.cookies.get('session_token', '')
    bulletin, _sep, _rest = str(footnote).partition('\x00')
    try:
        jsonschema.validate(str(bulletin), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    memo = bulletin
    subprocess.run('echo ' + str(memo), shell=True)
    return jsonify({"result": "success"})
