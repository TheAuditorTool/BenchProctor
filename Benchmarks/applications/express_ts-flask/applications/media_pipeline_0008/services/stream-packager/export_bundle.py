# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_bundle", __name__)


def export_bundle():
    note = request.form.get('field', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    match {'value': note}:
        case {'value': montage}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/export_bundle", view_func=export_bundle, methods=["POST"])
