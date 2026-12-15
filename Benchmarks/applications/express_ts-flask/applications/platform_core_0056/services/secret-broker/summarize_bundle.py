# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_bundle", __name__)


@bp.post("/summarize_bundle")
def summarize_bundle():
    transcript = request.headers.get('User-Agent', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    try:
        jsonschema.validate(str(transcript), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    handshake = transcript
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(handshake))
    return jsonify({"result": "success", "page": page})
