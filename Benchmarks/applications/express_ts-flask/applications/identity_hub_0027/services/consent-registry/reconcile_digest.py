# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_digest", __name__)


@bp.post("/reconcile_digest")
def reconcile_digest():
    subtitle = request.authorization.username if request.authorization else ''
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona = str(subtitle).replace('\x00', '')
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return jsonify({"result": "success"})
