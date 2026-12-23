# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_record", __name__)


@bp.post("/annotate_record")
def annotate_record():
    phrase = request.headers.get('Accept', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        dossier = phrase
    else:
        dossier = ''
    subprocess.run('echo ' + str(dossier), shell=True)
    return jsonify({"result": "success"})
