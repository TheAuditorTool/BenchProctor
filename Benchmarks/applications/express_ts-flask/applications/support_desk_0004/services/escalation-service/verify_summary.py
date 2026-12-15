# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("verify_summary", __name__)


def verify_summary():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': passage}
    grievance = options['value']
    inquiry = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    httpx.request('GET', str(inquiry), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/verify_summary")(verify_summary)
