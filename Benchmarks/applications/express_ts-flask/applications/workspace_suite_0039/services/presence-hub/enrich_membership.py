# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("enrich_membership", __name__)


@bp.route("/enrich_membership", methods=["POST"])
def enrich_membership():
    headline = request.headers.get('Authorization', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    heading = base64.b64decode(headline).decode('utf-8', 'ignore')
    return render_template_string('<div>{{ value }}</div>', value=str(heading))
