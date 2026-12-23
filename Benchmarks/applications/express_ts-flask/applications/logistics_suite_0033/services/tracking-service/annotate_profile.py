# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_profile", __name__)


@bp.route("/annotate_profile", methods=["POST"])
def annotate_profile():
    excerpt = request.args.get('id', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    consignment = unquote(excerpt)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
