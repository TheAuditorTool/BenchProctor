# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("rate_campaigns", __name__)


@bp.post("/campaigns/rate")
def rate_campaigns():
    requested = request.args.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    session['assignee'] = requested
    fragment = (request.headers.getlist('X-Tag') or [''])[0]
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    def rework_piece(column_batch):
        return column_batch.strip()
    data = rework_piece(fragment)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
