# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("validate_threshold", __name__)


@bp.route("/validate_threshold", methods=["POST"])
def validate_threshold():
    excerpt = request.cookies.get('session_token', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    consignment = bleach.clean(consignment)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(consignment) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
