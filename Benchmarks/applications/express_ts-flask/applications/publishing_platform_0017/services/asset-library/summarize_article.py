# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("summarize_article", __name__)


@bp.route("/summarize_article", methods=["POST"])
def summarize_article():
    summary = request.form.get('field', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    ctx = RequestContext(summary, source='form')
    addendum = ctx.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    addendum = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.head(str(addendum), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
