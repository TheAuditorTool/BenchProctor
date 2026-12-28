# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("tally_memberships", __name__)


@bp.post("/memberships/tally")
def tally_memberships():
    remark = (request.get_json(silent=True) or {}).get('payload', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = str(remark)[:1048576]
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('page=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
