# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("archive_digest", __name__)


@bp.route("/archive_digest", methods=["POST"])
def archive_digest():
    remark = request.headers.get('Authorization', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    dunning = bytes.fromhex(remark).decode('utf-8', 'ignore')
    dunning = bleach.clean(dunning)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return '<div>' + str(dunning) + '</div>'
