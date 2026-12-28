# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("extend_orders", __name__)


@bp.post("/orders/extend")
def extend_orders():
    subject = request.cookies.get('session_token', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data = ' '.join(str(subject).split())
    data = str(data).replace("<script", "")
    return '<div>' + str(data) + '</div>'
