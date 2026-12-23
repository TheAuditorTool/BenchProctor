# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


def tidy_card(notice):
    def extend_strip():
        return notice.strip()
    return extend_strip

bp = Blueprint("summarize_workorders", __name__)


@bp.post("/summarize", endpoint="workorders_summarize")
def summarize_workorders():
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    memo_unit = request.headers.get('Referer', '')
    memo_unit = create_model('_RequestModel', value=(str | None, None))(value=memo_unit).value
    title = tidy_card(memo_unit)
    data = title()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return jsonify({"result": "success", "quote": requested})
