# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("resolve_bundle", __name__)


@bp.route("/resolve_bundle", methods=["POST"])
def resolve_bundle():
    passage = request.headers.get('Authorization', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    rendition = base64.b64decode(passage).decode('utf-8', 'ignore')
    return render_template_string('<div>{{ value|safe }}</div>', value=str(rendition))
