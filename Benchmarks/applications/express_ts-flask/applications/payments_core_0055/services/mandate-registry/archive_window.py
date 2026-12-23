# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("archive_window", __name__)


def archive_window():
    remark = request.authorization.username if request.authorization else ''
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    def normalize(value):
        return value.strip()
    remittance = normalize(remark)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(remittance) + '</div>')
    return resp


bp.post("/archive_window")(archive_window)
