# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("publish_summary", __name__)


def publish_summary():
    passage = request.form.get('field', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    rendition = '%s' % (passage,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/publish_summary")(publish_summary)
