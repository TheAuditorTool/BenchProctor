# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("price_articles", __name__)


@bp.post("/price", endpoint="articles_price")
def price_articles():
    requested = request.args.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    session['assignee'] = requested
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    def condense_sheet(snapshot_row):
        return snapshot_row.strip()
    data = condense_sheet(heading)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
