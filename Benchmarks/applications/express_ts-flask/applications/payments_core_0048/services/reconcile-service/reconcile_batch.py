# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("run_reconciliation", __name__)


@bp.post("/run_reconciliation")
def run_reconciliation():
    remittance = (request.get_json(silent=True) or {}).get("payments_payload", "")
    remittance = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remittance})['value']
    content = Markup('<div>' + str(remittance) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
