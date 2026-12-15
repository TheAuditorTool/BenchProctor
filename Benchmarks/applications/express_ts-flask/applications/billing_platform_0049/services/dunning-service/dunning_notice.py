# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("send_dunning_notice", __name__)


def send_dunning_notice():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    arrears = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': arrears})['value']
    content = Markup('<div>' + str(arrears) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/send_dunning_notice")(send_dunning_notice)
