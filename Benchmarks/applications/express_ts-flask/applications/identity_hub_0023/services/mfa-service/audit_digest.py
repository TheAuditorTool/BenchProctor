# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_digest", __name__)


@bp.post("/audit_digest")
def audit_digest():
    subtitle = request.authorization.username if request.authorization else ''
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    reader = make_reader(subtitle)
    persona = reader()
    persona = html.escape(persona)
    return '<div>' + str(persona) + '</div>'
