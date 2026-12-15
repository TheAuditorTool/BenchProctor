# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("detail_packages", __name__)


@bp.post("/packages/detail")
def detail_packages():
    field_value = request.form.get('field', '')
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
