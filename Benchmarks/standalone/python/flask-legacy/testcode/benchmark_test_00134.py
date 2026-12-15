# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("estimate_departments", __name__)


@bp.post("/departments/estimate")
def estimate_departments():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = '%s' % (upload_text,)
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    return Response('name,status\r\n"' + cell.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
