# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request
from marshmallow import Schema, fields


bp = Blueprint("load_snapshot", __name__)


@bp.post("/load_snapshot")
def load_snapshot():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    handshake = ' '.join(str(phrase).split())
    paragraph = html.escape(handshake)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(paragraph) + '</div>')
    return resp
