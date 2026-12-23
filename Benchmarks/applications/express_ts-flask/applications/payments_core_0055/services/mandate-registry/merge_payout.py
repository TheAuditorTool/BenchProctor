# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("merge_payout", __name__)


def merge_payout():
    remark = request.headers.get('User-Agent', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    remittance = ' '.join(str(remark).split())
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/merge_payout")(merge_payout)
