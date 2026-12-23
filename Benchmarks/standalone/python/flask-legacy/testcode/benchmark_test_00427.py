# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import session
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("merge_bids", __name__)


@bp.post("/merge", endpoint="bids_merge")
def merge_bids():
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['tab'] = requested
    heading = request.headers.get('User-Agent', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    data = str(heading).replace('\x00', '')
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})
