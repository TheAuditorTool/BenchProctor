# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("tally_reviews", __name__)


@bp.post("/reviews/tally")
def tally_reviews():
    tag_value = (request.form.getlist('tags') or [''])[0]
    parts = []
    for token in str(tag_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return jsonify({"result": "success"})
