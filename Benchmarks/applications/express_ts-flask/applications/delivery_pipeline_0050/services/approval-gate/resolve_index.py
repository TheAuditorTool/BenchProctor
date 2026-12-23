# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resolve_index", __name__)


def resolve_index():
    headline = request.form.get('field', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    strip_value = lambda v: v.strip()
    blurb = strip_value(headline)
    httpx.request('GET', str(blurb), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/resolve_index")(resolve_index)
