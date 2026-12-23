# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import session
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("transfer_timesheets", __name__)


@bp.post("/timesheets/transfer")
def transfer_timesheets():
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['tab'] = requested
    excerpt = request.headers.get('User-Agent', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = str(excerpt).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})
