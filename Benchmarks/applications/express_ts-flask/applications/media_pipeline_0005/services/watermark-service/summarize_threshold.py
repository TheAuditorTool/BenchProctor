# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_threshold", __name__)


def summarize_threshold():
    footnote = request.args.get('id', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    parts = str(footnote).split(',')
    montage = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    requests.head(str(rendition), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_threshold", view_func=summarize_threshold, methods=["POST"])
