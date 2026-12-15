# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_subscriptions", __name__)


@bp.post("/subscriptions/summarize")
def summarize_subscriptions():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
    data = tag_header if tag_header else 'default'
    subprocess.run(['echo', data], shell=False)
    return jsonify({"result": "success"})
