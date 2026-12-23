# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("verify_report", __name__)


@bp.post("/verify_report")
def verify_report():
    footnote = request.headers.get('Accept', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    summary = ' '.join(str(footnote).split())
    if summary not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(summary), text=True, capture_output=True)
    return jsonify({"result": "success"})
