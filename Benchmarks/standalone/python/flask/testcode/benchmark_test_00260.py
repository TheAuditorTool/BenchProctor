# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("schedule_leads", __name__)


@bp.post("/leads/schedule")
def schedule_leads():
    host_value = request.headers.get('Host', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = ','.join(map(str.strip, str(host_value).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    with open('output.csv', 'a') as fh:
        fh.write(str(processed) + ',data\n')
    return jsonify({"result": "success"})
