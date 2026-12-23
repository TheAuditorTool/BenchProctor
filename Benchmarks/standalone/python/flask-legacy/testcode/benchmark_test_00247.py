# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request, jsonify
from flask import session
import re
from marshmallow import Schema, fields


bp = Blueprint("transfer_registrations", __name__)


@bp.post("/transfer", endpoint="registrations_transfer")
def transfer_registrations():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['sort'] = requested
    chunk = request.authorization.username if request.authorization else ''
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    def combine_block(outline_record):
        return outline_record.strip()
    data = combine_block(chunk)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
