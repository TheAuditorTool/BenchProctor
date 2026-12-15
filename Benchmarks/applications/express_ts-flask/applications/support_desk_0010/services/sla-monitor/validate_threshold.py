# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("validate_threshold", __name__)


@bp.route("/validate_threshold", methods=["POST"])
def validate_threshold():
    snippet = request.cookies.get('session_token', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    inquiry = str(snippet).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(grievance) + '</div>')
    return resp
