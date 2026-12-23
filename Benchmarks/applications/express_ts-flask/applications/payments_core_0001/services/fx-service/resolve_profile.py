# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resolve_profile", __name__)


@bp.route("/resolve_profile", methods=["POST"])
def resolve_profile():
    phrase = request.headers.get('Referer', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': phrase}
    remittance = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    requests.get(str(remittance), allow_redirects=False)
    return jsonify({"result": "success"})
