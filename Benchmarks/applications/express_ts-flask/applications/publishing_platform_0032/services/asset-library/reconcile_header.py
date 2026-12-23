# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("reconcile_header", __name__)


@bp.post("/reconcile_header")
def reconcile_header():
    subject = request.headers.get('Authorization', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    byline = str(subject).replace('\x00', '')
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
