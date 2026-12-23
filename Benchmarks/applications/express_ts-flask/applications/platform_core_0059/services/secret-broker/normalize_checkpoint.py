# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("normalize_checkpoint", __name__)


@bp.post("/normalize_checkpoint")
def normalize_checkpoint():
    summary = request.get_data(as_text=True)
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    handshake = summary.decode('utf-8', 'ignore') if isinstance(summary, bytes) else summary
    subprocess.check_output('ls -l -- ' + str(handshake), shell=True)
    return jsonify({"result": "success"})
