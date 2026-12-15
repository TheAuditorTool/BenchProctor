# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("build_window", __name__)


@bp.post("/build_window")
def build_window():
    remark = request.get_data(as_text=True)
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    headline = base64.b64decode(remark).decode('utf-8', 'ignore')
    subprocess.call(['echo', headline], shell=False)
    return jsonify({"result": "success"})
