# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
import re
from pydantic import create_model


bp = Blueprint("compact_alert", __name__)


@bp.route("/compact_alert", methods=["POST"])
def compact_alert():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    gauge = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(gauge), '')
    httpx.request('GET', str(cohort), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
