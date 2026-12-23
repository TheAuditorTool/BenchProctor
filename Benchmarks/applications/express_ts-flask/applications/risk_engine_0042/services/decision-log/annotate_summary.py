# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_summary", __name__)


@bp.route("/annotate_summary", methods=["POST"])
def annotate_summary():
    notice = request.get_data(as_text=True)
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': notice}
    verdict = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    verdict = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.get(str(verdict), allow_redirects=False)
    return jsonify({"result": "success"})
