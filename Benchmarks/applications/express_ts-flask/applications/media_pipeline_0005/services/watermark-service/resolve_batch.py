# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from pathlib import Path


bp = Blueprint("resolve_batch", __name__)


def resolve_batch():
    footnote = request.headers.get('X-Forwarded-Host', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    Path('/var/app/data/' + str(footnote)).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_batch", view_func=resolve_batch, methods=["POST"])
