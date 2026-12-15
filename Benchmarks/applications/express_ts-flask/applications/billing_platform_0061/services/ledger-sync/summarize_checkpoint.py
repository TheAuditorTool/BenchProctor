# SPDX-License-Identifier: Apache-2.0
import json
import os
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_checkpoint", __name__)


def summarize_checkpoint():
    footnote = request.get_data(as_text=True)
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    remittance = json.loads(footnote).get('value', '')
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    arrears = remittance
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(arrears)).read()
    return jsonify({"result": "success", "page": page})


bp.post("/summarize_checkpoint")(summarize_checkpoint)
