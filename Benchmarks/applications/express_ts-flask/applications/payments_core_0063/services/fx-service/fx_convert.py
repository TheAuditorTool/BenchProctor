# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("convert_fx", __name__)


def convert_fx():
    disbursement = (request.get_json(silent=True) or {}).get("payments_payload", "")
    disbursement = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': disbursement})['value']
    disbursement = bleach.clean(disbursement)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(disbursement) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/convert_fx")(convert_fx)
