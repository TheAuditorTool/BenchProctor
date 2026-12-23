# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("export_manifest", __name__)


@bp.post("/export_manifest")
def export_manifest():
    phrase = (request.headers.getlist('X-Tag') or [''])[0]
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    reader = make_reader(phrase)
    dossier = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", dossier):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(dossier), shell=True)
    return jsonify({"result": "success"})
