# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_manifest", __name__)


@bp.route("/compact_manifest", methods=["POST"])
def compact_manifest():
    subject = request.get_data(as_text=True)
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    strip_value = lambda v: v.strip()
    byline = strip_value(subject)
    try:
        jsonschema.validate(str(byline), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    addendum = byline
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(addendum))
    return jsonify({"result": "success", "page": page})
