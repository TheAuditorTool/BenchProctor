# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("normalize_invoice", __name__)


def normalize_invoice():
    paragraph = request.get_data(as_text=True)
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return jsonify({"result": "success", "page": page})


bp.post("/normalize_invoice")(normalize_invoice)
