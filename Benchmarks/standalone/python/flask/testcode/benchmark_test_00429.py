# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("review_receipts", __name__)


@bp.post("/review", endpoint="receipts_review")
def review_receipts():
    requested = request.args.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('task=' + str(requested),))
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    if basic_user:
        data = basic_user
    else:
        data = ''
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
