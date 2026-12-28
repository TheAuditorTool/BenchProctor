# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("review_lessons", __name__)


@bp.post("/lessons/review")
def review_lessons():
    tile = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '{}'.format(tile)
    requested = request.args.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success", "tool": requested})
