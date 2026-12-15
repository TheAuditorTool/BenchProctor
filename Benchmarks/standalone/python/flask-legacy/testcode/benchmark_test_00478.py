# SPDX-License-Identifier: Apache-2.0
import os
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("hold_listings", __name__)


@bp.post("/hold", endpoint="listings_hold")
def hold_listings():
    auth_header = request.headers.get('Authorization', '')
    form = FormData(payload=auth_header)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(processed))
    return jsonify({"result": "success"})
