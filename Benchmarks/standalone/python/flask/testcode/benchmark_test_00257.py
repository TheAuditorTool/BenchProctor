# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("restore_shipments", __name__)


@bp.post("/shipments/restore")
def restore_shipments():
    passage = request.headers.get('User-Agent', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = passage if passage else 'default'
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
