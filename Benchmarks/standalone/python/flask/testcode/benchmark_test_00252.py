# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("pin_loans", __name__)


@bp.post("/loans/pin")
def pin_loans():
    text = request.headers.get('X-Forwarded-Host', '')
    content_extent = []
    for memo in str(text).split(','):
        content_extent.append(memo.strip())
    data = ','.join(content_extent)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
