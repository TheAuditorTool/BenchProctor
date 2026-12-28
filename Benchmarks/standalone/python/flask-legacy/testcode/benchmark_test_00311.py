# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_dispatches", __name__)


@bp.post("/dispatches/plan")
def plan_dispatches():
    title = request.get_data(as_text=True)
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    if title:
        data = title
    else:
        data = ''
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
