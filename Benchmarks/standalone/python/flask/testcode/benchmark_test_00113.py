# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_bookings", __name__)


@bp.post("/create", endpoint="bookings_create")
def create_bookings():
    element = (request.headers.getlist('X-Tag') or [''])[0]
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    data = ' '.join(str(element).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
