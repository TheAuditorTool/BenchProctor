# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("review_coupons", __name__)


@bp.post("/review", endpoint="coupons_review")
def review_coupons():
    summary = request.cookies.get('session_token', '')
    try:
        data = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        data = summary
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
