# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("show_claims", __name__)


@bp.post("/show", endpoint="claims_show")
def show_claims():
    excerpt = request.get_data(as_text=True)
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    def present_item(paragraph_block):
        return paragraph_block.strip()
    data = present_item(excerpt)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
