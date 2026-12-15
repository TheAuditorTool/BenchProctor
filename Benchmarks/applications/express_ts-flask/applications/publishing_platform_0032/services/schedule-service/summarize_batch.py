# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("summarize_batch", __name__)


@bp.route("/summarize_batch", methods=["POST"])
def summarize_batch():
    subject = request.files['upload'].read().decode('utf-8', 'ignore')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            byline = str(subject).strip()
        case _:
            byline = str(subject)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    addendum = destinations.get(str(byline), 'https://status.pycdn.io/health')
    requests.get(str(addendum), allow_redirects=False)
    return jsonify({"result": "success"})
