# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
from pathlib import Path


bp = Blueprint("summarize_manifest", __name__)


@bp.route("/summarize_manifest", methods=["POST"])
def summarize_manifest():
    quotation = request.headers.get('X-Forwarded-For', '')
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    grievance = f'{quotation!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    verdict = grievance
    Path('/var/app/data/' + str(verdict)).write_text('data')
    return jsonify({"result": "success"})
