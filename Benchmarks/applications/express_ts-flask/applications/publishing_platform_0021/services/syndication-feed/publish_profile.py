# SPDX-License-Identifier: Apache-2.0
import io
import html
from flask import Blueprint, request
from marshmallow import Schema, fields


bp = Blueprint("publish_profile", __name__)


def publish_profile():
    preface = request.cookies.get('session_token', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    byline = str(preface).replace('\x00', '')
    byline = html.escape(byline)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/publish_profile")(publish_profile)
