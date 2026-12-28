# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("publish_roster", __name__)


def publish_roster():
    note = request.headers.get('Authorization', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    summary = base64.b64decode(note).decode('utf-8', 'ignore')
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(summary)))
    return resp


bp.post("/publish_roster")(publish_roster)
