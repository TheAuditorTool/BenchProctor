# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("build_summary", __name__)


@bp.post("/build_summary/<path:path_param>")
def build_summary(path_param):
    subtitle = path_param
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona = str(subtitle).replace('\x00', '')
    subprocess.Popen(['ls', '-l', '--', persona], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
