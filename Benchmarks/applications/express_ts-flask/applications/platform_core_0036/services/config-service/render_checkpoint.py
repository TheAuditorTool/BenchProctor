# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("render_checkpoint", __name__)


@bp.post("/render_checkpoint")
def render_checkpoint():
    blurb = request.files['upload'].read().decode('utf-8', 'ignore')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(blurb)
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(handshake)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
