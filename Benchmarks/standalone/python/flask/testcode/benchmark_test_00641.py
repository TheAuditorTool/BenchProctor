# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("price_events", __name__)


@bp.post("/events/price")
def price_events():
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
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
