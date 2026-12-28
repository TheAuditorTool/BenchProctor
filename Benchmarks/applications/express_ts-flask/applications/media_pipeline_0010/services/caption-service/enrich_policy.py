# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from flask import session
import bleach


bp = Blueprint("enrich_policy", __name__)


def enrich_policy():
    phrase = (request.form.getlist('tags') or [''])[0]
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(phrase))


bp.post("/enrich_policy")(enrich_policy)
