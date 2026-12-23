# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("batch_prescriptions", __name__)


@bp.post("/prescriptions/batch")
def batch_prescriptions():
    listing = request.headers.get('Accept', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    if listing:
        data = listing
    else:
        data = ''
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
