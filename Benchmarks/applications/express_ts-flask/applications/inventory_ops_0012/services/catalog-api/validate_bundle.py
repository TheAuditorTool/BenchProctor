# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from flask import session
import bleach
import markdown
from marshmallow import Schema, fields


bp = Blueprint("validate_bundle", __name__)


@bp.route("/validate_bundle", methods=["POST"])
def validate_bundle():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    backorder = phrase if phrase else 'default'
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
