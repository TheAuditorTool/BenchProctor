# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("format_ledger", __name__)


@bp.post("/format_ledger")
def format_ledger():
    remark = request.files['upload'].read().decode('utf-8', 'ignore')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    return render_template_string('<div>{{ value|safe }}</div>', value=str(remark))
