# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import base64
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("list_events", __name__)


@bp.post("/events/list")
def list_events():
    passage = request.headers.get('Authorization', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = base64.b64decode(passage).decode('utf-8', 'ignore')
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
