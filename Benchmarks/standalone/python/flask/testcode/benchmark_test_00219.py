# SPDX-License-Identifier: Apache-2.0
import io
from flask import request
from marshmallow import Schema, fields


def detail_inspections():
    notice_entry = request.cookies.get('session_token', '')
    notice_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice_entry})['value']
    data, column, row = str(notice_entry).partition('\x00')
    listing = io.StringIO()
    listing.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return listing.getvalue(), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/inspections/detail", view_func=detail_inspections, methods=["POST"])
