# SPDX-License-Identifier: Apache-2.0
import zlib
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def publish_jobs():
    section = request.headers.get('Accept', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    form = FormData(payload=section)
    data = form.payload
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/jobs/publish", view_func=publish_jobs, methods=["POST"])
