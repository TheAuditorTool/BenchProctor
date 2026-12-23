# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_dispatches", __name__)


@bp.post("/plan", endpoint="dispatches_plan")
def plan_dispatches():
    topic = request.get_data(as_text=True)
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    kind = 'json' if str(topic).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(topic).strip()
        case _:
            data = str(topic)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(data), 'r') as notice_item:
        subject = notice_item.read()
    return subject
