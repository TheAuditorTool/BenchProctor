# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_trace", __name__)


@bp.route("/annotate_trace", methods=["POST"])
def annotate_trace():
    memo = request.cookies.get('session_token', '')
    if memo:
        cohort = memo
    else:
        cohort = ''
    requests.get(str(cohort), allow_redirects=False)
    return jsonify({"result": "success"})
