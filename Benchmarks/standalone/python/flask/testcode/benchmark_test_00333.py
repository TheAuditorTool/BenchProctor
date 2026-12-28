# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("assign_lots", __name__)


@bp.post("/lots/assign")
def assign_lots():
    subject = request.authorization.username if request.authorization else ''
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    topic_extent = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match topic_extent:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success", "order_by": requested})
