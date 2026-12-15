# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
import jsonschema


bp = Blueprint("format_connector", __name__)


@bp.post("/format_connector")
def format_connector():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    handshake = ','.join(map(str.strip, str(phrase).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    paragraph = handshake
    return send_file('/var/app/data/' + str(paragraph))
