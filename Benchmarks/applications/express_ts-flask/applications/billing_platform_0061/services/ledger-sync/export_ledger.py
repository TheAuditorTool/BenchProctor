# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("export_ledger", __name__)


def export_ledger():
    footnote = request.headers.get('Authorization', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    remittance = base64.b64decode(footnote).decode('utf-8', 'ignore')
    return render_template_string('<div>{{ value }}</div>', value=str(remittance))


bp.post("/export_ledger")(export_ledger)
