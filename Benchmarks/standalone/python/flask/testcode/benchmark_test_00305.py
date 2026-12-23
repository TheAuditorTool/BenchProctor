# SPDX-License-Identifier: Apache-2.0
import sys
import jsonschema
import re
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("assign_programs", __name__)


@bp.post("/assign", endpoint="programs_assign")
def assign_programs():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    def regroup_entry(cell):
        return cell.strip()
    data = regroup_entry(user_id)
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    session['theme'] = requested
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
