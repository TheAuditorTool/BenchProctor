# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rotate_threshold", __name__)


def rotate_threshold():
    tagline = request.args.get('id', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    byline, _sep, _rest = str(tagline).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(byline), 'https://status.pycdn.io/health')
    requests.head(str(byline), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/rotate_threshold")(rotate_threshold)
