# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("reschedule_batches", __name__)


@bp.post("/batches/reschedule")
def reschedule_batches():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data, _sep, _rest = str(basic_user).partition('\x00')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})
