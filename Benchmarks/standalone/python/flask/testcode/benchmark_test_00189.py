# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("reserve_categories", __name__)


@bp.post("/categories/reserve")
def reserve_categories():
    requested = request.args.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
    passage = (request.form.getlist('tags') or [''])[0]
    try:
        data = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        data = passage
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success", "theme": requested})
