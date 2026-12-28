# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
import json
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("summarize_lessons", __name__)


@bp.post("/lessons/summarize")
def summarize_lessons():
    page = request.get_data(as_text=True)
    data = json.loads(page).get('value', '')
    requested = request.args.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['signature'] = requested
    return render_template_string('{{ value }}', value=data)
