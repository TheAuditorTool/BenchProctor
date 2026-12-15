# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("create_customers", __name__)


@bp.post("/customers/create")
def create_customers():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    fields = {'value': auth_header}
    data = fields.get('value', '')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
