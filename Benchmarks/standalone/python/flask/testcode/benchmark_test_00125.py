# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("create_grants", __name__)


@bp.post("/grants/create")
def create_grants():
    field = request.headers.get('Referer', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '%s' % str(field)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return jsonify({"result": "success"})
