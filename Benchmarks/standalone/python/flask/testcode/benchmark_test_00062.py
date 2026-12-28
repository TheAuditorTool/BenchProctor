# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("schedule_bids", __name__)


@bp.post("/schedule", endpoint="bids_schedule")
def schedule_bids():
    entry = request.args.get('id', '')
    data = '{}'.format(entry)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    eval(str(data))
    return jsonify({"result": "success"})
