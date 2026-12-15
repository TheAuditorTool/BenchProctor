# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("activate_terms", __name__)


@bp.post("/activate", endpoint="terms_activate")
def activate_terms():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = cookie_value if cookie_value else 'default'
    return render_template_string('<div>{{ value }}</div>', value=str(data))
