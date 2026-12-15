# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify
import json


bp = Blueprint("price_bids", __name__)


@bp.post("/bids/price")
def price_bids():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    try:
        data = json.loads(tag_header).get('value', tag_header)
    except (json.JSONDecodeError, AttributeError):
        data = tag_header
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    stream = io.FileIO('/var/app/data/' + str(processed))
    return Response(stream, mimetype='application/octet-stream')
