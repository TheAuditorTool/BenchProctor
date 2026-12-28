# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("approve_pledges", __name__)


@bp.post("/pledges/approve")
def approve_pledges():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '%s' % (passage,)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
