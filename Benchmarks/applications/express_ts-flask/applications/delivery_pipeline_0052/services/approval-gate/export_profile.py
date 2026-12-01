# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("export_profile", __name__)


@bp.route("/export_profile", methods=["POST"])
def export_profile():
    synopsis = request.headers.get('Authorization', '')
    reader = make_reader(synopsis)
    citation = reader()
    try:
        jsonschema.validate(str(citation), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    preface = citation
    subprocess.Popen('echo ' + str(preface), shell=True).wait()
    return jsonify({"result": "success"})
