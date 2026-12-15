# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("load_checkpoint", __name__)


def load_checkpoint():
    tagline = request.authorization.username if request.authorization else ''
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    strip_value = lambda v: v.strip()
    parcel = strip_value(tagline)
    consignment = bleach.clean(parcel)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return Response('<div>' + str(consignment) + '</div>', mimetype='text/html')


bp.add_url_rule("/load_checkpoint", view_func=load_checkpoint, methods=["POST"])
