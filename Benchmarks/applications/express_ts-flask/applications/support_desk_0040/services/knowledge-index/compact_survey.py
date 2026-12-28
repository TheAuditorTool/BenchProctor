# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("compact_survey", __name__)


@bp.route("/compact_survey", methods=["POST"])
def compact_survey():
    wording = (request.headers.getlist('X-Tag') or [''])[0]
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parts = str(wording).split(',')
    grievance = ' '.join(parts)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    os.system('echo ' + str(grievance))
    return jsonify({"result": "success", "page": page})
