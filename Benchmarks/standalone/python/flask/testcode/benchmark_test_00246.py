# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("finalize_venues", __name__)


@bp.post("/venues/finalize")
def finalize_venues():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '%s' % str(user_id)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
