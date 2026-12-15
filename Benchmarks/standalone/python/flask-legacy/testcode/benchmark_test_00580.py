# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("duplicate_jobs", __name__)


@bp.post("/jobs/duplicate")
def duplicate_jobs():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    processed = html.escape(auth_header)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
