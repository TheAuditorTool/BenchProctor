# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("split_events", __name__)


@bp.post("/events/split")
def split_events():
    notice = request.headers.get('Authorization', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    tidy_block = lambda row_stack: row_stack.strip()
    data = tidy_block(notice)
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['bio'] = requested
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
