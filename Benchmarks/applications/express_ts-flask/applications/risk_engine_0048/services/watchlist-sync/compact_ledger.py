# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("compact_ledger", __name__)


@bp.post("/compact_ledger")
def compact_ledger():
    memo = request.get_data(as_text=True)
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    verdict = re.fullmatch(r'(.*)', str(memo), re.DOTALL).group(1)
    base_dir = '/var/app/data'
    grievance = os.path.realpath(os.path.join(base_dir, verdict))
    if not grievance.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    return send_file(grievance)
