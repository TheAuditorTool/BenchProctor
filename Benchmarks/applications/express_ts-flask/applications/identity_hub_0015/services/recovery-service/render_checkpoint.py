# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("render_checkpoint", __name__)


def render_checkpoint():
    citation = request.headers.get('Authorization', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    reader = make_reader(citation)
    persona = reader()
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(persona) + '</div>')
    return resp


bp.post("/render_checkpoint")(render_checkpoint)
