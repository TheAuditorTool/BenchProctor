# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_canary", __name__)


@bp.route("/build_canary", methods=["POST"])
def build_canary():
    note = os.environ.get('DELIVERY_INPUT_0025', '')
    reader = make_reader(note)
    footnote = reader()
    try:
        jsonschema.validate(str(footnote), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    preface = footnote
    os.system('echo ' + str(preface))
    return jsonify({"result": "success"})
