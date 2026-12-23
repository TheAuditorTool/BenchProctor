# SPDX-License-Identifier: Apache-2.0
import os
import jsonschema
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_snapshot", __name__)


@bp.route("/normalize_snapshot", methods=["POST"])
def normalize_snapshot():
    caption = (request.form.getlist('tags') or [''])[0]
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    strip_value = lambda v: v.strip()
    headline = strip_value(caption)
    try:
        jsonschema.validate(str(headline), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.popen('ls -l -- ' + str(headline)).read()
    return jsonify({"result": "success", "page": page})
