# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("compact_batch", __name__)


def compact_batch():
    headline = request.cookies.get('session_token', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    ledger = str(headline).replace('\x00', '')
    ledger = html.escape(ledger)
    content = Markup('<div>' + str(ledger) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/compact_batch")(compact_batch)
